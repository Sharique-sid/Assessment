package com.ethara.taskmanager.controller;

import com.ethara.taskmanager.dto.MessageResponse;
import com.ethara.taskmanager.dto.TaskRequest;
import com.ethara.taskmanager.model.Project;
import com.ethara.taskmanager.model.Task;
import com.ethara.taskmanager.model.TaskStatus;
import com.ethara.taskmanager.model.User;
import com.ethara.taskmanager.repository.ProjectRepository;
import com.ethara.taskmanager.repository.TaskRepository;
import com.ethara.taskmanager.repository.UserRepository;
import com.ethara.taskmanager.security.UserDetailsImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    TaskRepository taskRepository;

    @Autowired
    ProjectRepository projectRepository;

    @Autowired
    UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<Task>> getAllTasks() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        
        String role = userDetails.getAuthorities().iterator().next().getAuthority();
        if(role.equals("ROLE_ADMIN")) {
            return ResponseEntity.ok(taskRepository.findAll());
        } else {
            return ResponseEntity.ok(taskRepository.findByAssignedToId(userDetails.getId()));
        }
    }

    @PostMapping
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<?> createTask(@Valid @RequestBody TaskRequest request) {
        Optional<Project> project = projectRepository.findById(request.getProjectId());
        if(project.isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Project not found"));
        }

        User assignedTo = null;
        if(request.getAssignedToId() != null) {
            assignedTo = userRepository.findById(request.getAssignedToId()).orElse(null);
        }

        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .status(TaskStatus.TODO)
                .dueDate(request.getDueDate())
                .project(project.get())
                .assignedTo(assignedTo)
                .build();

        taskRepository.save(task);
        return ResponseEntity.ok(new MessageResponse("Task created successfully!"));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateTaskStatus(@PathVariable Long id, @RequestBody TaskRequest request) {
        Optional<Task> taskOpt = taskRepository.findById(id);
        if(taskOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        Task task = taskOpt.get();
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        String role = userDetails.getAuthorities().iterator().next().getAuthority();

        // Check if member is assigned to this task
        if(role.equals("ROLE_MEMBER") && (task.getAssignedTo() == null || !task.getAssignedTo().getId().equals(userDetails.getId()))) {
            return ResponseEntity.status(403).body(new MessageResponse("Unauthorized to update this task"));
        }

        try {
            task.setStatus(TaskStatus.valueOf(request.getStatus()));
            taskRepository.save(task);
            return ResponseEntity.ok(new MessageResponse("Task status updated!"));
        } catch(IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(new MessageResponse("Invalid status"));
        }
    }
}
