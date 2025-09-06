export default function Test() {
  return (
    <div>
      <div style={{ backgroundColor: 'red', color: 'white', padding: '2rem' }}>
        <h1>Inline CSS Test</h1>
        <p>If you see this with red background, inline CSS is working!</p>
      </div>
      <div className="bg-blue-500 text-white p-8 text-2xl mt-4">
        <h1>Tailwind Test</h1>
        <p>If you see this with blue background, Tailwind is working!</p>
      </div>
    </div>
  )
}
