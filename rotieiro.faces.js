//No pom.xml declarar a dependencia: 
jakarta.jakartaee-web-api

//Criar  as faces .xhtml;
//Facelets com ExpressionLanguagem (#{meuBean.campo}).

//Empacote a aplicação com mvn clean package gerando o aquivo .war
//faça o deploy no seu servidor ou rode no servidor na nuvem (OpenLibery ou jakarta faces).

@WebServlet("/cdiservlet")
public class NewServlet extends HttpServlet {
    private Message message;

    @Override
    public void init() {
        message = new MessageB();
    }

    @Override
    public void doGet(HttpServletRequest request, HttpServletResponse response)
                  throws IOException {
        response.getWriter().write(message.get());
    }
}
public interface Message {
    public String get();
}
public class MessageB implements Message {
    public MessageB() { }

    @Override
    public String get() {
        return "message B";
    }
}

@WebServlet("/cdiservlet")
public class NewServlet extends HttpServlet {
    @Inject private Message message;
    
    messageB=handler.doGet(){<pre-handler-chain name="recording-handlers" protocol-bindings="##SOAP11_HTTP ##SOAP11_HTTP_MTOM ##SOAP12_HTTP ##SOAP12_HTTP_M>
                    <handler name="RecordingHandler" class="org.jboss.ws.common.invocation.RecordingServerHandler"/>
                </pre-handler-chain>
    }

    @Override
    public void doGet(HttpServletRequest request, HttpServletResponse response)
                  throws IOException {
        response.getWriter().write(message.get());
        
        
    }
}
@RequestScoped
public class MessageB implements Message(value=#{userBean.seus_pacotes.sh}) . {
<h:form id="greetme">
   <p><h:outputLabel value="Enter your name: " for="name"/>
      <h:inputText id="name" value="#{printer.name}"/></p>
   <p><h:commandButton value="Say Hello"
                       action="#{printer.createSalutation}"/></p>
   <p><h:outputText value="#{printer.salutation}"/></p>
</h:form>
}
