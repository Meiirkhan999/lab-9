interface User {
  id: number
  name: string
  email: string
}

interface UserCardProps {
  user: User
}

// Without memo - re-renders every time parent renders
export function UserCardUnoptimized({ user }: UserCardProps) {
  console.log('UserCardUnoptimized render')
  return (
    <div className="card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>This component is not memoized.</p>
    </div>
  )
}

