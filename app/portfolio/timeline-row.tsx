import { OrganizationMark } from './organization-mark'

function EntryTitle({ name, link }: { name: string; link?: string }) {
  return (
    <h3 className="font-medium">
      {link ? (
        <a
          href={link}
          className="underline decoration-zinc-400 underline-offset-4 hover:decoration-current"
        >
          {name}
        </a>
      ) : (
        name
      )}
    </h3>
  )
}

export function TimelineRow({
  organization,
  title,
  detail,
  link,
  period,
}: {
  organization: string
  title?: string
  detail?: string
  link?: string
  period?: string
}) {
  return (
    <li className="timeline-row">
      <OrganizationMark organization={organization} />
      <div className="min-w-0">
        <EntryTitle name={title ?? organization} link={link} />
        {detail && (
          <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
            {detail}
          </p>
        )}
      </div>
      {period && <p className="timeline-period">{period}</p>}
    </li>
  )
}
