import { useApp } from '../context';
import { t } from '../lib/i18n';
import { checkForUpdate, dismissUpdate, installUpdate, isDismissed, updaterAvailable, useUpdate } from '../lib/updater';
import { cx } from '../lib/util';
import { Icon } from './ui';

/** "What's new" of an update: its CHANGELOG.md section (headings and bullets), shown as plain text. */
export function UpdateNotes({ notes }: { notes?: string }) {
  // Releases up to 1.2.2 only carried a link to the release page.
  if (!notes || notes.startsWith('See https://')) return null;
  const headings: Record<string, string> = {
    'New features': t('Nouvelles fonctions'),
    'Bug fixes': t('Bugs corrigés'),
    'Other changes': t('Autres changements'),
  };
  const lines = notes.split('\n').map((l) => l.trim()).filter(Boolean);
  return (
    <details className="update-notes">
      <summary>{t('Nouveautés')}</summary>
      <div className="update-notes-body">
        {lines.map((l, i) => {
          const heading = /^#+\s+(.*)/.exec(l)?.[1];
          if (heading) return <h4 key={i}>{headings[heading] ?? heading}</h4>;
          const item = /^[-*]\s+(.*)/.exec(l)?.[1];
          return (
            <p key={i} className={cx(item && 'update-notes-item')}>
              {item ?? l}
            </p>
          );
        })}
      </div>
    </details>
  );
}

/** Notice shown when a new version is available, or while it downloads. */
export function UpdateBanner() {
  const u = useUpdate();
  if (u.status === 'downloading') {
    return (
      <div className="update-toast" role="status">
        <Icon name="download" size={18} />
        <div className="update-text">
          {u.progress == null
            ? t('Téléchargement de la mise à jour…')
            : t('Téléchargement de la mise à jour… {pct} %', { pct: Math.round(u.progress * 100) })}
        </div>
      </div>
    );
  }
  if (u.status !== 'available' || isDismissed(u.version)) return null;
  return (
    <div className="update-toast" role="status">
      <Icon name="download" size={18} />
      <div className="update-text">
        <div className="setting-title">{t('Ondes {version} est disponible', { version: u.version })}</div>
        <div className="muted small">{t('Vous utilisez la version {version}.', { version: __APP_VERSION__ })}</div>
        <UpdateNotes notes={u.notes} />
      </div>
      <button className="btn sm" onClick={() => void installUpdate()}>
        {t('Installer et redémarrer')}
      </button>
      <button className="icon-btn" title={t('Plus tard')} onClick={() => dismissUpdate(u.version)}>
        <Icon name="x" size={16} />
      </button>
    </div>
  );
}

/** "Updates" section of the Settings view. */
export function UpdateSettings() {
  const { settings, setSettings } = useApp();
  const u = useUpdate();
  if (!updaterAvailable) return null;
  const auto = settings.autoUpdate !== false;
  const busy = u.status === 'checking' || u.status === 'downloading';

  let status: string;
  switch (u.status) {
    case 'checking':
      status = t('Recherche en cours…');
      break;
    case 'none':
      status = t('Ondes est à jour.');
      break;
    case 'available':
      status = t('Ondes {version} est disponible', { version: u.version });
      break;
    case 'downloading':
      status = t('Téléchargement de la mise à jour…');
      break;
    case 'error':
      status = t('Impossible de vérifier les mises à jour : {error}', { error: u.error });
      break;
    default:
      status = t('Version installée : {version}', { version: __APP_VERSION__ });
  }

  return (
    <section>
      <h2>{t('Mises à jour')}</h2>
      <div className="card">
        <div className="setting">
          <div>
            <div className="setting-title">{t('Version {version}', { version: __APP_VERSION__ })}</div>
            <div className="muted small">{status}</div>
            {u.status === 'available' && <UpdateNotes notes={u.notes} />}
          </div>
          {u.status === 'available' ? (
            <button className="btn" onClick={() => void installUpdate()}>
              <Icon name="download" size={16} /> {t('Installer et redémarrer')}
            </button>
          ) : (
            <button className="btn ghost" disabled={busy} onClick={() => void checkForUpdate()}>
              <Icon name="refresh" size={16} /> {t('Rechercher')}
            </button>
          )}
        </div>
        <div className="setting setting-sep">
          <div>
            <div className="setting-title">{t('Recherche automatique')}</div>
            <div className="muted small">{t('Au démarrage puis toutes les 6 heures.')}</div>
          </div>
          <div className="segmented">
            <button className={cx(auto && 'on')} onClick={() => setSettings({ autoUpdate: true })}>
              {t('Activée')}
            </button>
            <button className={cx(!auto && 'on')} onClick={() => setSettings({ autoUpdate: false })}>
              {t('Désactivée')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
