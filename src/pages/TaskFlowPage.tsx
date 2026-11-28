import { Link, href, routePath } from '../lib/router.tsx';
import { useLang, useT } from '../lib/i18n.tsx';
import { Icon } from '../components/ui/Icon.tsx';
import { TaskFlowBoard } from '../components/taskflow/TaskFlowBoard.tsx';

/** /lab/taskflow/ — the TaskFlow experiment as a standalone, usable page. */
export function TaskFlowPage() {
  const t = useT();
  const lang = useLang();
  const f = t.taskflow;
  return (
    <article className="tfp" data-tone="light" aria-labelledby="tf-title">
      <div className="wrap">
        <Link href={href(routePath({ name: 'services', lang }), 'creative')} className="case__back label">
          <Icon name="arrow-left" size={14} /> {f.back}
        </Link>
        <header className="sec-head tfp__head">
          <p className="sec-head__meta label" aria-hidden="true"><span className="label--muted">{f.eyebrow}</span></p>
          <h1 id="tf-title" className="sec-head__title display">{f.title}</h1>
          <p className="sec-head__intro">{f.intro}</p>
        </header>
        <TaskFlowBoard />
      </div>
    </article>
  );
}
