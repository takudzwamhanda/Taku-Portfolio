class PortfolioRepository {
    // In a real app, this might fetch from an API or local JSON
    fun getProjects(): List<Project> {
        return listOf(
            Project(
                "1",
                "Awesome App 1",
                "This app does amazing things.",
                projectUrl = "https://github.com/yourusername/awesome-app1"
            ),
            Project(
                "2",
                "Cool Library",
                "A useful library for developers.",
                projectUrl = "https://github.com/yourusername/cool-library"
            ),
            Project("3", "Portfolio Website", "My personal website showcasing my work.")
        )
    }
}