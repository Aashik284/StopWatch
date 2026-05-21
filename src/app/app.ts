import { Component, computed, signal } from '@angular/core';
type Lap={
  lap:number;
  time:string;
  total:string;
}
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  timer = signal(0);
  totalTimer = signal(0);
  laps=signal<Lap[]>([]);
  besttime=0;
  running = signal(false);
  bestlap='00:00:00:00';
  timerId=0;
  formatter(time:number){
    const seconds = Math.floor(time / 100) % 60;
    const minutes = Math.floor(time / 6000) % 60;
    const hours = Math.floor(time / 360000);
    return `${hours.toString().padStart(2,'0')}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
  }
  formatedTimer = computed(()=>this.formatter(this.timer()) );
  formatedtotalTimer = computed(()=>this.formatter(this.totalTimer()));
  addLap(){
    this.totalTimer.set(this.timer()+this.totalTimer());
    this.laps.update((lap)=>[{
      lap:lap.length+1,
      time:this.formatedTimer(),
      total:this.formatedtotalTimer()
    },...lap]);
if(this.besttime===0 || this.timer()<this.besttime){
  this.besttime=this.timer();
   this.bestlap=this.formatter(this.besttime);
  }

    this.timer.set(0);
  }
  deleteLaps(){
    this.pause();
    this.laps.set([]);
    this.bestlap='00:00:00:00';
    this.besttime=0;
  }

  reset(){
    // if(this.running()) return;
    clearInterval(this.timerId);
    this.timer.set(0);
    this.totalTimer.set(0);
    this.besttime=0;
    this.bestlap='00:00:00:00';
    this.laps.set([]);
  }
  start()
  {
    this.running.set(true);
    this.timerId=setInterval(() => {
      this.timer.update(value => value + 1);
    }, 10);
  }
  pause()
  {
    clearInterval(this.timerId);
    this.running.set(false);
  }

}
