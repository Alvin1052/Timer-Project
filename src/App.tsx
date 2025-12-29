import { useState } from 'react';

function App() {
  const dur_menit = 0;
  const dur_detik = 5;
  const [detik, setDetik] = useState(dur_detik);
  const [menit, setMenit] = useState(dur_menit);
  const [notif, setNotif] = useState('');

  // const timerId = useRef(0);
  const startCount = () => {
    // if (timerId.current) return;

    // timerId.current = setInterval(() => {
    //   setDetik((t) => t - 1);
    // }, 1000);

    // console.log(timerId.current);
    let detikss = detik;
    while (detikss > 0) {
      setTimeout(() => {
        console.log(detikss);
        detikss--;
      }, 1000);
    }
    setTimeout(() => {
      if (detik <= 0) {
        if (menit <= 0) {
          console.log('timeout');
          setNotif('timeout');
        } else {
          setMenit(() => menit - 1);
          setDetik(60);
        }
      } else {
        setDetik(() => detik - 1);
      }
    }, 1000);
  };

  const reset = () => {
    // clearInterval(timerId.current);
    // timerId.current = 0;
    setDetik(0);
    setMenit(0);
  };

  return (
    <div>
      <input type='text' className='ring-2 ring-pink-300' />
      <div>
        {/* timer:{menit ?? '00'}  */}
        {detik ?? '00'}
      </div>

      <div className='flex gap-10'>
        <button onClick={startCount}>start</button>
        <button onClick={reset}>reset</button>
      </div>
      {/* <div>{notif}</div> */}
    </div>
  );
}

export default App;
