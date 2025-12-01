import http from 'k6/http'
import { check, sleep } from 'k6'

export const options = {
  stages: [
    { duration: '30s', target: 300 },
    { duration: '1m', target: 300 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'],
    http_req_failed: ['rate<0.05'],
  },
}

export default function () {
  const payload = JSON.stringify({
    email: 'artur@gmail.com',
    password: 'Teste123!@#',
  })

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  }

  const res = http.post('http://127.0.0.1:3333/login', payload, params)

  check(res, {
    'status is 200': (r) => r.status === 200,
  })

  sleep(0.1)
}
