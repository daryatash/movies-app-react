import { useQuery } from "@tanstack/react-query"
import { getStaff } from "../../api/films"
import AsyncState from "../AsyncState"
import styles from './StaffTab.module.css'
import type { Staff } from "../../types"
import { Link } from 'react-router'
import { useShowMore } from "../../hooks/useShowMore"
import ShowMoreActions from "../ShowMoreActions"

type StaffTabProps = {
  filmId: number,
  enabled: boolean
}

function groupByProfessionKey(items: Staff[]) {
  const grouped: Record<string, Staff[]> = {}

  for (const member of items) {
    const key = member.professionKey

    if (!grouped[key]) {
      grouped[key] = []
    }

    grouped[key].push(member)
  }

  return grouped
}

export default function StaffTab({ filmId, enabled }: StaffTabProps) {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ['films', filmId, 'staff'],
    queryFn: () => getStaff(String(filmId)),
    enabled,
  })

  const allStaff = data ?? []
  const { visibleItems, hasMore, showMore, showAll } = useShowMore(allStaff, 15, 15)
  const groupedStaff = groupByProfessionKey(visibleItems)

  return (
    <AsyncState 
      error={isError ? error : null}
      loading={isPending}
      empty={!data || data.length === 0}
      onRetry={refetch}
    >
      <div className={styles.groups}>
        {Object.entries(groupedStaff).map(([profession, members]) => {
          const headingId = `staff-group-${profession}`
          return (
            <section key={profession} className={styles.group} aria-labelledby={headingId}>
              <h3 id={headingId} className={styles.groupTitle}>{members[0].professionText}</h3>
              <ul className={styles.members}>
                {members.map(member => (
                  <li key={member.staffId} className={styles.member}>
                    <Link to={`/person/${member.staffId}`} className={styles.memberLink}>
                      <img 
                        src={member.posterUrl || `${import.meta.env.BASE_URL}images/no-poster.jpg`}
                        alt={member.nameRu ?? member.nameEn ?? 'Без имени'}
                        className={styles.avatar}
                        width="80"
                        height="80"
                        loading="lazy"
                      />
                      <div className={styles.memberInfo}>
                        <span className={styles.memberName}>
                          {member.nameRu ?? member.nameEn}
                        </span>
                        {member.description && (
                          <span className={styles.memberRole}>{member.description}</span>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
        )})}
      </div>
      {hasMore && <ShowMoreActions onShowMore={showMore} onShowAll={showAll} />}
    </AsyncState>
  )
}