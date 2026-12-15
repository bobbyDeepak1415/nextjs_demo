

import Hello from './components/Hello'
import Hello2 from './components/Hello2';

export default function Home() {

  console.log("server")

  return (
    <main>
      <div>

      Hello
      </div>
      <Hello/>
      <Hello2/>
    </main>
  );
}
