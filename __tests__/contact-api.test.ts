import {POST} from '@/app/api/contact/route';
import {NextRequest} from 'next/server';

vi.mock('resend', () => {
  const mockSend = vi.fn().mockResolvedValue({data: {id: 'test-id'}, error: null});
  class Resend {
    emails = {send: mockSend};
    constructor(_key: string) {}
  }
  return {Resend};
});

test('returns 200 on valid input', async () => {
  const req = new NextRequest('http://localhost/api/contact', {
    method: 'POST',
    body: JSON.stringify({name: 'Test', email: 'test@example.com', message: 'Hello'}),
    headers: {'content-type': 'application/json'},
  });
  const res = await POST(req);
  expect(res.status).toBe(200);
  const json = await res.json();
  expect(json.success).toBe(true);
});

test('returns 400 on missing fields', async () => {
  const req = new NextRequest('http://localhost/api/contact', {
    method: 'POST',
    body: JSON.stringify({name: 'Test'}),
    headers: {'content-type': 'application/json'},
  });
  const res = await POST(req);
  expect(res.status).toBe(400);
});

test('returns 400 when body is empty', async () => {
  const req = new NextRequest('http://localhost/api/contact', {
    method: 'POST',
    body: JSON.stringify({}),
    headers: {'content-type': 'application/json'},
  });
  const res = await POST(req);
  expect(res.status).toBe(400);
});
