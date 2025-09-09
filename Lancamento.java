import javax.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "lancamentos")
public class Lancamento {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private LocalDate data;
    private String discriminacao;
    private String atividade;
    private BigDecimal saldoAnterior;
    private BigDecimal debitoGob;
    private BigDecimal debitoGodf;
    private BigDecimal debitoLoja;
    private BigDecimal credito;
    private BigDecimal saldo;
    private String tipo; // Ex: 'RECEITA', 'DESPESA', 'BALANCETE'
    
    // Construtores, Getters e Setters
}