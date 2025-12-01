#!/usr/bin/env python3
"""
Backend API Testing for Spider-Man Cybersecurity Landing Page
Tests the FastAPI backend endpoints
"""

import requests
import json
import sys
from datetime import datetime

# Get backend URL from frontend .env file
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading frontend .env: {e}")
        return None

def test_root_endpoint(base_url):
    """Test GET /api/ endpoint"""
    print("\n=== Testing GET /api/ endpoint ===")
    
    try:
        url = f"{base_url}/api/"
        print(f"Testing URL: {url}")
        
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("message") == "CyberShield API is running":
                print("✅ Root endpoint test PASSED")
                return True
            else:
                print(f"❌ Root endpoint test FAILED - Expected 'CyberShield API is running', got: {data}")
                return False
        else:
            print(f"❌ Root endpoint test FAILED - Status code: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Root endpoint test FAILED - Request error: {e}")
        return False
    except Exception as e:
        print(f"❌ Root endpoint test FAILED - Unexpected error: {e}")
        return False

def test_contact_endpoint(base_url):
    """Test POST /api/contact endpoint"""
    print("\n=== Testing POST /api/contact endpoint ===")
    
    try:
        url = f"{base_url}/api/contact"
        print(f"Testing URL: {url}")
        
        # Test data as specified in the request
        test_data = {
            "name": "Peter Parker",
            "email": "peter.parker@dailybugle.com", 
            "phone": "+90 555 123 45 67",
            "message": "Merhaba, siber güvenlik hizmetleriniz hakkında bilgi almak istiyorum. Spider-Man temalı güvenlik çözümleriniz çok etkileyici görünüyor!"
        }
        
        headers = {
            "Content-Type": "application/json"
        }
        
        print(f"Request Data: {json.dumps(test_data, indent=2)}")
        
        response = requests.post(url, json=test_data, headers=headers, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("success") == True and "Mesajınız başarıyla alındı" in data.get("message", ""):
                print("✅ Contact endpoint test PASSED")
                return True
            else:
                print(f"❌ Contact endpoint test FAILED - Unexpected response format: {data}")
                return False
        else:
            print(f"❌ Contact endpoint test FAILED - Status code: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Contact endpoint test FAILED - Request error: {e}")
        return False
    except Exception as e:
        print(f"❌ Contact endpoint test FAILED - Unexpected error: {e}")
        return False

def test_contact_endpoint_validation(base_url):
    """Test POST /api/contact endpoint with invalid data"""
    print("\n=== Testing POST /api/contact endpoint validation ===")
    
    try:
        url = f"{base_url}/api/contact"
        
        # Test with missing required fields
        invalid_data = {
            "name": "Test User"
            # Missing email and message
        }
        
        headers = {
            "Content-Type": "application/json"
        }
        
        print(f"Testing with invalid data: {json.dumps(invalid_data, indent=2)}")
        
        response = requests.post(url, json=invalid_data, headers=headers, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 422:  # FastAPI validation error
            print("✅ Contact endpoint validation test PASSED")
            return True
        else:
            print(f"❌ Contact endpoint validation test FAILED - Expected 422, got: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Contact endpoint validation test FAILED - Request error: {e}")
        return False
    except Exception as e:
        print(f"❌ Contact endpoint validation test FAILED - Unexpected error: {e}")
        return False

def main():
    print("🕷️ Spider-Man Cybersecurity Backend API Tests 🕷️")
    print("=" * 60)
    
    # Get backend URL
    backend_url = get_backend_url()
    if not backend_url:
        print("❌ Could not get backend URL from frontend/.env")
        sys.exit(1)
    
    print(f"Backend URL: {backend_url}")
    
    # Run tests
    results = []
    
    # Test root endpoint
    results.append(test_root_endpoint(backend_url))
    
    # Test contact endpoint
    results.append(test_contact_endpoint(backend_url))
    
    # Test contact endpoint validation
    results.append(test_contact_endpoint_validation(backend_url))
    
    # Summary
    print("\n" + "=" * 60)
    print("🕷️ TEST SUMMARY 🕷️")
    print("=" * 60)
    
    passed = sum(results)
    total = len(results)
    
    print(f"Tests Passed: {passed}/{total}")
    
    if passed == total:
        print("✅ All tests PASSED!")
        return 0
    else:
        print("❌ Some tests FAILED!")
        return 1

if __name__ == "__main__":
    exit_code = main()
    sys.exit(exit_code)