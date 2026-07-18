import http from 'k6/http';
import { check, sleep } from 'k6';

const TARGET = __ENV.TARGET || 'http://storefront.k6-demo.svc.cluster.local';

export const options = {
  stages: [
    { duration: '30s', target: 5 },
    { duration: '1m', target: 30 },
    { duration: '2m', target: 30 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<300'],
    checks: ['rate>0.99'],
  },
};

export default function () {
  const response = http.get(TARGET);

  check(response, {
    'la aplicación responde 200': (r) => r.status === 200,
    'el contenido de la home es el esperado': (r) => r.body && r.body.includes('Welcome to nginx!'),
  });

  sleep(1);
}
