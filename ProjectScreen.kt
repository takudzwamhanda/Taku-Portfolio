    import androidx.compose.foundation.clickable
    import androidx.compose.foundation.layout.*
    import androidx.compose.foundation.lazy.LazyColumn
    import androidx.compose.foundation.lazy.items
    import androidx.compose.material3.*
    import androidx.compose.runtime.Composable
    import androidx.compose.runtime.collectAsState
    import androidx.compose.runtime.getValueimport androidx.compose.ui.Modifier
    import androidx.compose.ui.platform.LocalUriHandler
    import androidx.compose.ui.unit.dp
    import androidx.lifecycle.viewmodel.compose.viewModel

    @Composable
    fun ProjectScreen(projectViewModel: ProjectViewModel = viewModel()) {
        val projects by projectViewModel.projects.collectAsState()
        val uriHandler = LocalUriHandler.current

        if (projects.isEmpty()) {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = androidx.compose.ui.Alignment.Center) {
                CircularProgressIndicator() // Show loading or handle empty state
            }
        } else {
            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                items(projects) { project ->
                    ProjectItem(project = project, onItemClick = { url ->
                        url?.let { uriHandler.openUri(it) }
                    })
                }
            }
        }
    }

    @OptIn(ExperimentalMaterial3Api::class)
    @Composable
    fun ProjectItem(project: Project, onItemClick: (String?) -> Unit) {
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .clickable(enabled = project.projectUrl != null) { onItemClick(project.projectUrl) },
            elevation = CardDefaults.cardElevation(defaultElevation = 4.dp)
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Text(text = project.name, style = MaterialTheme.typography.titleMedium)
                Spacer(modifier = Modifier.height(4.dp))
                Text(text = project.description, style = MaterialTheme.typography.bodyMedium)
                // You could add an Image here if project.imageUrl is available
                // and a button/link icon if project.projectUrl is available
            }
        }
    }
