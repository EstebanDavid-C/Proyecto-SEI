package com.sei.dashboard.web;

import java.security.Principal;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class DashboardController {

	@GetMapping("/")
	String home() {
		return "redirect:/dashboard";
	}

	@GetMapping("/login")
	String login() {
		return "login";
	}

	@GetMapping("/dashboard")
	String dashboard(Principal principal, Model model) {
		model.addAttribute("username", principal.getName());
		return "dashboard/index";
	}
}
