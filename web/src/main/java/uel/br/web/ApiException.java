package uel.br.web;

import java.util.Map;

public class ApiException extends RuntimeException {    
    
    private final Map<String, String> erros;

    public ApiException(String mensagem, Map<String, String> erros){
        super(mensagem);
        this.erros = erros;
    }

    public Map<String, String> getErros(){
        return this.erros;
    }
}
