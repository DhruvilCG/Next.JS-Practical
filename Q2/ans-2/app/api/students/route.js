export async function GET() {
  const students = [
    { id: 1, name: 'Dhruvil', course: 'Computer Science' },
    { id: 2, name: 'Kashyap', course: 'Data Science' },
    { id: 3, name: 'Deep', course: 'Information Technology' },
    { id: 4, name: 'Mayank', course: 'Electronics' },
    { id: 5, name: 'Kalp', course: 'Mechanical' },
  ]

  return Response.json(students)
}