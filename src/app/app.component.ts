import { Component,OnInit,ElementRef, Renderer2, ViewChildren ,QueryList} from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import{QuestionServiceService} from './question-service.service';
import{QuestionInterface,OptionInterface,Answers,resultSummary} from './question.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Quiz';
  word:any=[];
  que:QuestionInterface[]=[];
  answ:Answers[]=[];
  jsonData: any;
  row:number = 13;
  totalCorrect:number=0;
  isEXamStart:boolean=false;
  timer:number=120;
  interval:any='';
  activeClass="hide";
  questionCounter:number=1;
  totalQuestion:number=0;
  isSubmitted:boolean=false;
  totalWrong:number=0;
  totalNotAnswered:number=0;
  summary:resultSummary[]=[];
  totalAttempt:number=0;
  disAbleSubmit:boolean=true;
   //objectKeys = Object.keys;
   @ViewChildren('qCard') qCard: QueryList<ElementRef>| undefined;
  constructor(private question:QuestionServiceService,private el:ElementRef,private render:Renderer2){
  
  }
  
  ngOnInit()
  {
    this.answ=[];
    this.question.getState().subscribe((data)=>{
    this.que = data;
    this.totalQuestion=this.que.length;
    console.log(this.totalQuestion);
  });
}
postAnswer(event:any,id:number)
{
  let post = event.target.value.toUpperCase();
  let right = this.que[id-1].answer;
  let correct=false;
  if(post==right)
  {
    this.totalCorrect++;
    correct=true;
  }else{
    this.totalWrong++;
  }
  this.que[id-1].postOption=post;
  this.que[id-1].isCorrect=correct;
  this.que[id-1].isAttempt=true;
  this.totalAttempt = this.que.filter(question => question.isAttempt).length;
  if(this.totalAttempt==this.totalQuestion)
  {
    this.disAbleSubmit=false;
  }
  console.log(this.que);
}
startExam()
{
  this.timer=120;
  this.totalCorrect=0;
  this.questionCounter=1;
  this.isEXamStart=true;
  this.interval = setInterval(()=>{
    if(this.timer!=0)
    {
      this.timer--;
    }
    else{
      alert('timeup');
      clearInterval(this.interval);
      this.submitExam();
    }
  },1000);
}
submitExam()
{ 
  let submit = 0;
  if(this.timer > 0)
  {
    if(confirm('Are you sure'))
    {
      submit = 1;
    }
  }else{
   submit=1;
  }
  if(submit==1)
  {
    
    clearInterval(this.interval);
    this.totalAttempt = this.que.filter(question => question.isAttempt).length;
    this.totalWrong = this.que.filter(question => !question.isCorrect).length;
    this.isEXamStart=false;
    this.isSubmitted=true;
  }
}
nextQuestion(qCard:HTMLDivElement,index:number)
{
  const nextSibling = qCard.nextElementSibling;
  const previousSibling = qCard.previousElementSibling;

  if (nextSibling) {
    qCard.classList.remove('show');
    qCard.classList.add('hide');
    nextSibling.classList.remove('hide');
    nextSibling.classList.add('show');
    this.questionCounter++;
  }
  
}
previousQuestion(qCard:HTMLDivElement)
{
  const nextSibling = qCard.nextElementSibling;
  const previousSibling = qCard.previousElementSibling;

  if (previousSibling && this.questionCounter > 1) {
    qCard.classList.remove('show');
    qCard.classList.add('hide');
    previousSibling.classList.remove('hide');
    previousSibling.classList.add('show');
    this.questionCounter--;
  }
}
removeSelection(qCard:HTMLDivElement,id:number)
{
  if(id>0)
  {
    this.que[id].isAttempt=false;
    let radiosBtn = qCard.querySelectorAll("input[type=radio]");
    radiosBtn.forEach((radio:any)=>{
      radio.checked=false;

    });
    // radiosBtn.forEach((radio:HTMLInputElement)=>{
    //     radio.checked=false;
    // });
  }
}
}
