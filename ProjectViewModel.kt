import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

class ProjectViewModel(private val repository: PortfolioRepository = PortfolioRepository()) : ViewModel() {

    private val _projects = MutableStateFlow<List<Project>>(java.util.Collections.emptyList())
    val projects: StateFlow<List<Project>> = _projects

    init {
        loadProjects()
    }

    private fun loadProjects() {
        viewModelScope.launch { // Use coroutines for background work
            _projects.value = repository.getProjects()
        }
    }
}