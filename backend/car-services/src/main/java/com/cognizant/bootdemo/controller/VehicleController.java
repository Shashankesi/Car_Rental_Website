package com.cognizant.bootdemo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.cognizant.bootdemo.models.dao.services.VehicleService;
import com.cognizant.bootdemo.models.pojo.Vehicle;
import com.cognizant.bootdemo.config.JwtUtil;

@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {

	private static final Logger log = LoggerFactory.getLogger(VehicleController.class);

	@Autowired
	public VehicleService VehicleServiceImpl;

	@Autowired
	private JwtUtil jwtUtil;

	/**
	 * Helper method to validate JWT token from Authorization header
	 */
	private String validateAndExtractEmail(String authHeader) {
		if (authHeader == null || !authHeader.startsWith("Bearer ")) {
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid Authorization header");
		}

		String token = authHeader.substring(7); // strip "Bearer "

		if (!jwtUtil.validateToken(token)) {
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid JWT token");
		}

		String email = jwtUtil.extractEmail(token);
		log.info("Validated user email: {}", email);
		return email;
	}
	
	@PostMapping("/save")
	public ResponseEntity<?> SaveEmp(
			@RequestHeader(value = "Authorization", required = false) String authHeader,
			@RequestBody Vehicle veh) {
		// Validate JWT token
		validateAndExtractEmail(authHeader);

		Vehicle v = VehicleServiceImpl.saveVehicle(veh);
		if (v == null) {
			return new ResponseEntity<String>("Vehicle Id already exist", HttpStatus.BAD_REQUEST);
		}
		return new ResponseEntity<String>("Vehicle inserted successfully with Id " + veh.getVehicleID(),
				HttpStatus.ACCEPTED);
	}
	
	@GetMapping("/getAllVehicles")
	public ResponseEntity<?> getVehicles(){
		List<Vehicle>list=VehicleServiceImpl.getAllVehicle();
		
		if(list.size()==0)
		{
			return new ResponseEntity<String>("No Vehicle exists",HttpStatus.BAD_REQUEST);
		}
		else 
		{
			return new ResponseEntity<List<Vehicle>>(list,HttpStatus.ACCEPTED);
		}	}
	
	@GetMapping("/{id}")
	public ResponseEntity<?> getvehiclebyId(@PathVariable int id){
		Vehicle v=VehicleServiceImpl.getVehiclebyId(id);
		if(v==null)
		{
			return new ResponseEntity<String>("No Vehicle exists",HttpStatus.BAD_REQUEST);
		}
		else
		{
			return new ResponseEntity<Vehicle>(v,HttpStatus.ACCEPTED);
		}

	}
	@PutMapping("/updateVehicle/{id}")
	public ResponseEntity<?> VehicleUpdate(
			@RequestHeader(value = "Authorization", required = false) String authHeader,
			@RequestBody Vehicle v, @PathVariable int id) {
		// Validate JWT token
		validateAndExtractEmail(authHeader);

		return new ResponseEntity<String>(VehicleServiceImpl.updateVehiclebyId(v, id), HttpStatus.ACCEPTED);
	}
	
	
	@DeleteMapping("/deleteVehicle/{id}")
	public ResponseEntity<?> deleteVehiclebyid(
			@RequestHeader(value = "Authorization", required = false) String authHeader,
			@PathVariable int id) {
		// Validate JWT token
		validateAndExtractEmail(authHeader);

		return new ResponseEntity<String>(VehicleServiceImpl.deleteVehiclebyId(id), HttpStatus.ACCEPTED);
	}
	
	@GetMapping("/{brand}")
	public	ResponseEntity<?> getvehiclebybrand(@PathVariable String brand){
		return new ResponseEntity<List<Vehicle>>(VehicleServiceImpl.getVehiclebybrand(brand),HttpStatus.ACCEPTED);
	}
 
	@GetMapping("/{min}/{max}")
	public ResponseEntity<?> getVehByPriceRange(@PathVariable int min,@PathVariable int max){
		return new ResponseEntity<List<Vehicle>>(VehicleServiceImpl.getVehicleByRange(min, max),HttpStatus.ACCEPTED);
	}
	
}
