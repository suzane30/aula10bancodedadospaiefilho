import { Pessoa } from "./Pessoa";

export class PessoaPj extends Pessoa {
    public Pj: Number

    constructor( Pj, nome, idade){
        super (nome,idade)
        this.Pj = Pj
    }

    declarar(){}
    

}