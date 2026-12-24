function Credits({ credits }) {
  const director = credits.crew.find((person) => person.job === 'Director')
  const composer = credits.crew.find((person) => person.job === 'Original Music Composer')

  const rows = [
    { role: 'Directed by', name: director?.name },
    ...credits.cast.slice(0, 4).map((actor) => ({ role: actor.character, name: actor.name })),
    { role: 'Music by', name: composer?.name },
  ].filter((row) => row.name)

  return (
    <dl className="credits">
      {rows.map((row) => (
        <div key={`${row.role}-${row.name}`} className="credits-row">
          <dt>{row.role || 'With'}</dt>
          <dd>{row.name}</dd>
        </div>
      ))}
    </dl>
  )
}

export default Credits
