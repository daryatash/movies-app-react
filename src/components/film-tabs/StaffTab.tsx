import { useQuery } from "@tanstack/react-query"
import { getStaff } from "../../api/films"
import AsyncState from "../AsyncState"
import styles from './StaffTab.module.css'
import type { Staff } from "../../types"
import { useState } from "react"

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

  const [visibleMembers, setVisibleMembers] = useState(15)

  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ['films', filmId, 'staff'],
    queryFn: () => getStaff(String(filmId)),
    enabled,
  })

  const allStaff = data ?? []
  const visibleStaff = allStaff.slice(0, visibleMembers)
  const groupedStaff = groupByProfessionKey(visibleStaff)

  return (
    <AsyncState 
      error={isError ? error : null}
      loading={isPending}
      empty={!data || data.length === 0}
      onRetry={refetch}
    >
      <div className={styles.groups}>
        {Object.entries(groupedStaff).map(([profession, members]) => (
          <section key={profession} className={styles.group}>
            <h3 className={styles.groupTitle}>{members[0].professionText}</h3>
            <ul className={styles.members}>
              {members.map(member => (
                <li key={member.staffId} className={styles.member}>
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
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {visibleMembers < allStaff.length && (
        <div className={styles.actions}>
          <button className={styles.showMore} onClick={() => setVisibleMembers(prev => prev + 15)}>
            Показать ещё
          </button>
          <button className={styles.showAll} onClick={() => setVisibleMembers(allStaff.length)}>
            Показать всех
          </button>
        </div>
      )}
    </AsyncState>
  )
}