import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import quizz_question from '../../../Data/quizz_questions.json';
import { QuizResult } from '../../models/quiz-result/quiz-result-module';

@Component({
  selector: 'app-quizz',
  imports: [CommonModule],
  templateUrl: './quizz.html',
  styleUrl: './quizz.css',
})
export class Quizz {

  title:string=""

  questions: any
  questionSelected: any

  answers:string[]=[]

  answerSelected: {
    title: string
    image: string
  } | null = null


  questionIndex:number = 0
  questionMaxIndex:number = 0

  finished: boolean = false

  ngOnInit(): void {
    if(quizz_question){
      this.finished = false
      this.title = quizz_question.title

      this.questions = quizz_question.questions
      this.questionSelected = this.questions[this.questionIndex]

      this.questionIndex = 0
      this.questionMaxIndex = this.questions.length

    }
  }

  playerChoose(value:string){
    this.answers.push(value)
    this.nextStep()
  }

  async nextStep(){
    this.questionIndex +=1

    if(this.questionMaxIndex > this.questionIndex){
      this.questionSelected = this.questions[this.questionIndex]
    } else {
      const finalAnswer: string = await this.checkResult(this.answers)
      this.finished = true

      this.answerSelected =
        quizz_question.results[
          finalAnswer as keyof typeof quizz_question.results
        ]
    }
  }

  async checkResult(answers: string[]){
    const result = this.answers.reduce((previous, current, i, arr) =>{
      if(arr.filter(item => item === previous).length > arr.filter(item => item === current).length){
        return previous
      }else{
        return current
      }
    })
    return result
  }

}
