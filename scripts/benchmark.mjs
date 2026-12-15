import {run} from '../engine.mjs';console.log(JSON.stringify({schema:'agenttimemachine-benchmark-v1',runs:Array.from({length:10},(_,i)=>run(i+1,500))},null,2));
