import React, { useState, useMemo } from 'react';

const generateFactoryData = () => {
  const bays = [];
  for (let b = 1; b <= 3; b++) {
    const bayObj = {
      id: `bay-${b}`,
      name: `Bay ${String.fromCharCode(64 + b)}`,
      cells: []
    };
    for (let c = 1; c <= 10; c++) {
      const cellObj = {
        id: `cell-${b}-${c}`,
        name: `Cell ${c}`,
        machines: []
      };
      for (let m = 1; m <= 4; m++) {
        const isRunning = Math.random() > 0.5;
        const machineObj = {
          id: `m-${b}-${c}-${m}`,
          name: `M${m}`,
          status: isRunning ? 'Running' : 'Stopped'
        };
        cellObj.machines.push(machineObj);
      }
      bayObj.cells.push(cellObj);
    }
    bays.push(bayObj);
  }
  return bays;
};

export default function MachineStatusDashboard() {
  const [activeBay, setActiveBay] = useState(null);
  const [machineOverrides, setMachineOverrides] = useState({});

  const factoryData = useMemo(() => {
    return generateFactoryData();
  }, []);

  const toggleBay = (bayId) => {
    setActiveBay(prev => (prev === bayId ? null : bayId));
  };

  const toggleMachine = (machineId, currentStatus) => {
    setMachineOverrides(prev => ({
      ...prev,
      [machineId]: currentStatus === 'Running' ? 'Stopped' : 'Running'
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center p-6 lg:p-12 w-full font-sans">
      <div className="w-full max-w-[120rem]">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-slate-900 tracking-tight">Machine Status Dashboard</h1>

        <div className="flex flex-col gap-4 w-full">
          {factoryData.map(bay => {
            const isExpanded = activeBay === bay.id;

            return (
              <div key={bay.id} className="w-full flex flex-col">
                <button
                  id={`btn-${bay.id}`}
                  type="button"
                  role="button"
                  aria-expanded={isExpanded}
                  aria-controls={`content-${bay.id}`}
                  onClick={() => toggleBay(bay.id)}
                  className="w-full text-left bg-white hover:bg-slate-50 p-6 rounded-lg border border-slate-200 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 group"
                >
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-semibold text-slate-900">{bay.name}</h2>
                    <span className="text-slate-500 transform transition-transform duration-300 text-2xl leading-none">
                      {isExpanded ? "−" : "+"}
                    </span>
                  </div>
                </button>

                <div
                  id={`content-${bay.id}`}
                  role="region"
                  aria-labelledby={`btn-${bay.id}`}
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[2500px] mt-4 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
                    {bay.cells.map(cell => (
                      <div key={cell.id} className="bg-slate-100 rounded-xl p-6 border border-slate-200 shadow-sm">
                        <h3 className="text-3xl font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">{cell.name}</h3>
                        <div className="grid grid-cols-1 gap-4">
                          {cell.machines.map(machine => {
                            const currentStatus = machineOverrides[machine.id] !== undefined ? machineOverrides[machine.id] : machine.status;
                            const isRunning = currentStatus === 'Running';
                            return (
                              <button
                                key={machine.id}
                                onClick={() => toggleMachine(machine.id, currentStatus)}
                                className="bg-white hover:bg-slate-50 rounded-lg p-5 flex items-center justify-between gap-4 border border-slate-200 transition-all focus:outline-none focus:ring-2 focus:ring-slate-400 hover:scale-[1.02] active:scale-[0.98] w-full cursor-pointer shadow-sm group"
                              >
                                <div className="flex items-center gap-4 text-left">
                                  <div className={`w-8 h-8 rounded-full flex-shrink-0 transition-colors ${isRunning ? 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)]' : 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]'}`}></div>
                                  <span className="text-2xl text-slate-800 font-bold">{machine.name}</span>
                                </div>
                                <div className={`px-4 py-2 rounded-md text-sm sm:text-base font-bold tracking-wider transition-colors ${isRunning ? 'bg-green-100 text-green-700 border border-green-200 group-hover:bg-green-200' : 'bg-red-100 text-red-700 border border-red-200 group-hover:bg-red-200'}`}>
                                  {isRunning ? 'RUNNING' : 'STOPPED'}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
