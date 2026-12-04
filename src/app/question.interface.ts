export interface OptionInterface{
        A:string,
        B:string,
        C:string,
        D:string
}
export interface QuestionInterface {
    id:number,
    question:string,
    answer:string,
    option:OptionInterface
    postOption:string,
    isCorrect:boolean,
    isAttempt:boolean
}
export interface Answers{
    id:number,
    postAnswer:string,
    rightAnswer:string,
    isCorrect:boolean
}
 export interface resultSummary{
    totalAttempt:number,
    totalCorrect:number,
    totalWrong:number
}