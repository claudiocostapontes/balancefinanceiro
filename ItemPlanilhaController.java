import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/itens")
@CrossOrigin(origins = "http://localhost:4200") // Permite requisições do Angular
public class ItemPlanilhaController {

    @Autowired
    private ItemPlanilhaRepository repository;

    @GetMapping
    public List<ItemPlanilha> listarItens() {
        return repository.findAll();
    }

    @PostMapping
    public ItemPlanilha adicionarItem(@RequestBody ItemPlanilha item) {
        return repository.save(item);
    }

    @PutMapping("/{id}")
    public ItemPlanilha atualizarItem(@PathVariable Long id, @RequestBody ItemPlanilha item) {
        item.setId(id);
        return repository.save(item);
    }

    @DeleteMapping("/{id}")
    public void deletarItem(@PathVariable Long id) {
        repository.deleteById(id);
    }
}