import { Pessoa} from "./Pessoa";

 export class PessoaFisica extends Pessoa{
    public cpf : Number ;

    constructor (cpf, nome, idade ) {

        super (nome,idade)
        this.cpf= cpf
    }
    falar (){}

    
    }


    





 