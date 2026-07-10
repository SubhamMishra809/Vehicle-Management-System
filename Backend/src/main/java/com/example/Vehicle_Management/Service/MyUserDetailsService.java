package com.example.Vehicle_Management.Service;


import com.example.Vehicle_Management.Repository.UserRepo;
import com.example.Vehicle_Management.Model.User;

import com.example.Vehicle_Management.Security.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class MyUserDetailsService implements UserDetailsService {

	@Autowired
	private UserRepo repo;


	@Override
	public UserDetails loadUserByUsername(String email)
			throws UsernameNotFoundException {

		User user = repo.findByEmail(email).orElseThrow(() ->
						new UsernameNotFoundException("User 404"));

		return new UserPrincipal(user);
	}

}

//	@Override
//	public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
//
//	User user= repo.findByEmail(email);
//
//	if (user==null) {
//		System.out.println("User 404");
//		throw new UsernameNotFoundException("User 404");
//	}
//		 return new UserPrincipal(user);
//	}