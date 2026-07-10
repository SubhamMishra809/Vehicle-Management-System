package com.example.Vehicle_Management.Repository;

import com.example.Vehicle_Management.Model.Role;
import com.example.Vehicle_Management.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepo extends JpaRepository<User, Integer> {

	Optional<User> findByEmail(String email);

	Long countByRole(Role role);
	Long countByRoleAndActive(Role role, Boolean active);


	boolean existsByRole(Role role);

}
