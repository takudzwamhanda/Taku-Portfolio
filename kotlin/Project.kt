data class Project(
    val id: String,
    val name: String,
    val description: String,
    val imageUrl: String? = null, // Optional image
    val projectUrl: String? = null // Link to the project
)