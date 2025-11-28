import { useState } from 'react'

const StopWatch = () => {
    const [timer, setTimer] = useState({ hour: 0,min: 0, sec: 0, millisec: 0 })
    const [status, setStatus] = useState<number | null>(null)

    let updateHour = timer.hour;
    let updateMin = timer.min;
    let updateSec = timer.sec;
    let updateMilisec = timer.millisec;

    const start = () => {
        if (status === null) {  
            setStatus(setInterval(CountTimer, 10));
        }
    };

    const stop = () => {
        clearInterval(status!);
        setStatus(null);
    };

    const reset = () => {
        clearInterval(status!);
        setStatus(null);
        setTimer({ hour: 0,min: 0, sec: 0, millisec: 0 });
    };

    const CountTimer = () => {
        if (updateMilisec === 100) {
            updateMilisec = 0;
            updateSec++
        }
        if (updateSec === 60) {
            updateSec = 0;
            updateMin++
        }
        if (updateMin === 60) {
            updateMin = 0;
            updateHour++
        }
        updateMilisec++;

        return setTimer({ hour: updateHour, min: updateMin, sec: updateSec, millisec: updateMilisec })
    }
    return (
        <>
          <div className="flex justify-center items-center h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">

 
  <div className="flex flex-col justify-center items-center w-[350px] h-[300px] bg-gray-900 border-2 border-blue-500 rounded-2xl shadow-[0_0_25px_rgba(59,130,246,0.3)] p-6">


    <h1 className="text-2xl text-gray-300 font-semibold mb-2 tracking-wider">H : M : S : MS</h1>

    <h1 className="text-3xl text-white font-semibold mb-4">
      {timer.hour} : {timer.min} : {timer.sec} : {timer.millisec}
    </h1>


    <div className="flex gap-4 mt-4">

      <button
        onClick={start}
        className="px-6 py-3 bg-green-900 text-white font-semibold rounded-full shadow-md hover:bg-green-600 hover:shadow-lg transition active:scale-95"
      >
        Start
      </button>

      <button
        onClick={stop}
        className="px-6 py-3 bg-red-800 text-white font-semibold rounded-full shadow-lg hover:bg-red-500 transition active:scale-95"
      >
        Stop
      </button>

      <button
        onClick={reset}
        className="px-6 py-3 bg-black text-blue-500 font-semibold rounded-full shadow-lg border border-blue-500 hover:bg-gray-800 hover:shadow-[0_0_10px_#3b82f6] transition active:scale-95"
      >
        Reset
      </button>

    </div>
  </div>

</div>

        </>
    )
}
export default StopWatch
