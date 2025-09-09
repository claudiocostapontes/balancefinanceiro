import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/lancamentos")
@CrossOrigin(origins = "http://localhost:4200") // Permite acesso do frontend Angular
public class LancamentoController {

    @Autowired
    private LancamentoRepository repository;

    @GetMapping
    public List<Lancamento> listarTodos() {
        return repository.findAll();
    }

    @PostMapping
    public Lancamento criarLancamento(@RequestBody Lancamento lancamento) {
        return repository.save(lancamento);
    }
    
    @PutMapping("/{id}")
    public Lancamento atualizarLancamento(@PathVariable Long id, @RequestBody Lancamento lancamento) {
        lancamento.setId(id);
        return repository.save(lancamento);
    }

    @DeleteMapping("/{id}")
    public void deletarLancamento(@PathVariable Long id) {
        repository.deleteById(id);
    }
}