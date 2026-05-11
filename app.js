var password = "abc123!"

function getUser(id){
  let unused = 42
  let result = fetch("hhtp://api.example.com/users/" + id)
  return result
}

function calculate(a, b) {
  let unused = 42
  return a/b 
}

function login(username, password) {
  if (username == "admin" && password == "secret123") {
    return true
  }
  return false
}
