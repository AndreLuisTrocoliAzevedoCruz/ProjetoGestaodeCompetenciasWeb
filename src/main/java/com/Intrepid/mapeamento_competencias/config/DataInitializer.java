package com.Intrepid.mapeamento_competencias.config;

import com.Intrepid.mapeamento_competencias.entity.Curso;
import com.Intrepid.mapeamento_competencias.entity.Questao;
import com.Intrepid.mapeamento_competencias.repository.CursoRepository;
import com.Intrepid.mapeamento_competencias.repository.QuestaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private CursoRepository cursoRepository;

    @Autowired
    private QuestaoRepository questaoRepository;

    @Override
    public void run(String... args) throws Exception {
        // Verificar se já existem cursos
        if (cursoRepository.count() == 0) {
            criarCursosComQuestoes();
        }
    }

    private void criarCursosComQuestoes() {
        // Curso 1: Java Básico
        Curso javaBasico = new Curso(
                "Java para Iniciantes",
                "Aprenda os fundamentos da linguagem Java desde os conceitos básicos até orientação a objetos.",
                "Java",
                "D",
                "C",
                120,
                "☕"
        );
        javaBasico = cursoRepository.save(javaBasico);

        // Questões Java
        Questao q1Java = new Questao(
                "O que é o JVM?",
                "Java Virtual Machine - executa bytecode Java",
                "Java Visual Manager - interface gráfica",
                "Java Version Manager - controla versões",
                "Java Variable Machine - gerencia variáveis",
                "A",
                javaBasico
        );

        Questao q2Java = new Questao(
                "Qual keyword define uma classe em Java?",
                "class",
                "interface",
                "struct",
                "object",
                "A",
                javaBasico
        );

        Questao q3Java = new Questao(
                "Como declarar uma variável constante?",
                "final int x = 10;",
                "const int x = 10;",
                "constant int x = 10;",
                "static int x = 10;",
                "A",
                javaBasico
        );

        questaoRepository.saveAll(Arrays.asList(q1Java, q2Java, q3Java));

        // Curso 2: Spring Boot
        Curso springBoot = new Curso(
                "Spring Boot Essentials",
                "Domine o framework Spring Boot para criar aplicações Java robustas e eficientes.",
                "Spring Boot",
                "C",
                "B",
                180,
                "🌱"
        );
        springBoot = cursoRepository.save(springBoot);

        // Questões Spring Boot
        Questao q1Spring = new Questao(
                "O que é Spring Boot?",
                "Framework para criar aplicações standalone Spring",
                "IDE para desenvolvimento Java",
                "Servidor de aplicações",
                "Linguagem de programação",
                "A",
                springBoot
        );

        Questao q2Spring = new Questao(
                "Qual anotação inicia uma aplicação Spring Boot?",
                "@SpringBootApplication",
                "@StartApplication",
                "@BootInit",
                "@SpringStart",
                "A",
                springBoot
        );

        Questao q3Spring = new Questao(
                "O que o Spring Boot AutoConfiguration faz?",
                "Configura automaticamente beans baseado em dependências",
                "Instala automaticamente o Spring",
                "Cria automaticamente o banco de dados",
                "Configura automaticamente o servidor web",
                "A",
                springBoot
        );

        questaoRepository.saveAll(Arrays.asList(q1Spring, q2Spring, q3Spring));

        // Curso 3: React Fundamentos
        Curso react = new Curso(
                "React.js Moderno",
                "Aprenda React com hooks, componentes funcionais e as melhores práticas atuais.",
                "React",
                "C",
                "B",
                150,
                "⚛️"
        );
        react = cursoRepository.save(react);

        // Questões React
        Questao q1React = new Questao(
                "O que é JSX?",
                "Sintaxe que permite HTML no JavaScript",
                "Novo linguagem de programação",
                "Biblioteca de estilos",
                "Framework backend",
                "A",
                react
        );

        Questao q2React = new Questao(
                "Qual hook gerencia estado em componentes funcionais?",
                "useState",
                "useEffect",
                "useContext",
                "useReducer",
                "A",
                react
        );

        Questao q3React = new Questao(
                "Como passar dados do pai para filho?",
                "Via props",
                "Via state",
                "Via context",
                "Via ref",
                "A",
                react
        );

        questaoRepository.saveAll(Arrays.asList(q1React, q2React, q3React));

        // Curso 4: Python para Análise
        Curso python = new Curso(
                "Python para Data Science",
                "Domine Python, pandas e numpy para análise de dados e ciência de dados.",
                "Python",
                "B",
                "A",
                200,
                "🐍"
        );
        python = cursoRepository.save(python);

        // Questões Python
        Questao q1Python = new Questao(
                "Para que serve o pandas?",
                "Manipulação e análise de dados",
                "Desenvolvimento web",
                "Machine learning",
                "Automação de testes",
                "A",
                python
        );

        Questao q2Python = new Questao(
                "Como criar um DataFrame vazio?",
                "pd.DataFrame()",
                "pandas.DataFrame()",
                "new DataFrame()",
                "DataFrame.create()",
                "A",
                python
        );

        Questao q3Python = new Questao(
                "Qual biblioteca é usada para computação numérica?",
                "numpy",
                "math",
                "scipy",
                "numeric",
                "A",
                python
        );

        questaoRepository.saveAll(Arrays.asList(q1Python, q2Python, q3Python));

        // Curso 5: Banco de Dados
        Curso bancoDados = new Curso(
                "SQL e Modelagem de Dados",
                "Aprenda SQL, modelagem relacional e otimização de consultas.",
                "Banco de Dados",
                "C",
                "B",
                160,
                "🗄️"
        );
        bancoDados = cursoRepository.save(bancoDados);

        // Questões Banco de Dados
        Questao q1BD = new Questao(
                "O que é uma chave primária?",
                "Identificador único de um registro",
                "Chave para acessar o banco",
                "Tipo de índice",
                "Restrição de integridade",
                "A",
                bancoDados
        );

        Questao q2BD = new Questao(
                "Qual comando seleciona dados?",
                "SELECT",
                "GET",
                "FIND",
                "QUERY",
                "A",
                bancoDados
        );

        Questao q3BD = new Questao(
                "O que é normalização?",
                "Organizar dados para reduzir redundância",
                "Ajustar performance do banco",
                "Padronizar nomes de tabelas",
                "Converter tipos de dados",
                "A",
                bancoDados
        );

        questaoRepository.saveAll(Arrays.asList(q1BD, q2BD, q3BD));

        System.out.println("✅ Cursos e questões criados com sucesso!");
    }
}