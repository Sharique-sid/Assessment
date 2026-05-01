package com.ethara.taskmanager.repository;

import com.ethara.taskmanager.model.Task;
import com.ethara.taskmanager.model.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByProjectId(Long projectId);
    List<Task> findByAssignedToId(Long userId);
    long countByStatus(TaskStatus status);
}
