

import Hello from '@/components/Hello'

export default function Home() {

  console.log("server")

  return (
    <main>
      <div>

      Hello
      </div>
      <Hello/>
    </main>
  );
}
