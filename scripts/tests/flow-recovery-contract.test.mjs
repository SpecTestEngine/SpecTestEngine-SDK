import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const sdk = require('../../clients/typescript/dist/index.js');
const runId = '019f9100-0000-7000-8000-000000000001';
const operationId = '019f9100-0000-7000-8000-000000000002';
const key = '019f9100-0000-7000-8000-000000000003';
const manifestHash = 'a'.repeat(64);
const bindings = { count: 7, enabled: false, token: '${fresh.token}' };
const operation = { operationId, state: 'OUTCOME_UNKNOWN', flowId: null, failureCode: null,
  idempotencyKey: key, name: 'Recovered checkout', description: null, manifestHash,
  copiedDependencies: 1, totalDependencies: 2 };
const draftInput = { manifestHash, mode: 'RESTORE', expectedFlowRevision: 2,
  sourceStepIds: [runId, null], dependencyRevisions: { dependency: 3 }, bindings,
  draft: { name: 'Checkout', browserSession: { url: 'https://example.test' }, steps: [
    { stepType: 'API_SPEC', specType: 'REST', specId: runId, orderIndex: 0, overrideValues: { count: 7, enabled: false } },
    { stepType: 'BROWSER_ACTION', browserActionType: 'CLICK', selector: '#confirm', orderIndex: 1 }] } };

test('generated recovery transport keeps typed drafts, pagination and GET-only review and readback', async () => {
  const calls = [];
  const api = new sdk.FlowsApi(new sdk.Configuration({ basePath: 'https://example.test',
    accessToken: 'fixture-authority', fetchApi: async (url, init) => {
      calls.push({ url, init });
      const body = url.endsWith('/recovery/review') ? { historical: { runId, available: false, reason: 'LEGACY_NO_MANIFEST',
        manifestVersion: 1, stepCount: 0, copyCount: 0, bindings: [], dependencies: { items: [], page: 0,
          size: 20, totalElements: 0, totalPages: 0, first: true, last: true } },
        targetRevision: 2, dependencyRevisions: {}, occurrences: [], restoreAvailable: false, restoreReason: 'LEGACY_NO_MANIFEST' }
        : url.includes('/dependencies?') ? { items: [], page: 2, size: 20, totalElements: 0, totalPages: 0, first: false, last: true }
        : url.includes('/dependencies/') ? { summary: { key: 'version/key', kind: 'REST', sourceName: 'Catalog',
          format: 'JSON', definitionHash: 'b'.repeat(64), roles: ['PLANNED_NOT_EXECUTED'], bindingCount: 0 },
          definition: { definitionJson: '{}', bindings: [], unavailableReason: null } }
        : url.endsWith('/recovery/draft-run') ? { id: runId, flowName: 'Checkout', overallTestFlowStatus: 'PASS', steps: [] }
        : operation;
      return new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } });
    } }));
  const review = await api.reviewFlowRecovery({ runId });
  assert.equal(review.historical.reason, 'LEGACY_NO_MANIFEST');
  assert.equal(review.restoreAvailable, false);
  await api.listFlowRecoveryDependencies({ runId, page: 2, size: 20 });
  const detail = await api.getFlowRecoveryDependency({ runId, dependencyKey: 'version/key' });
  assert.deepEqual(detail.summary.roles, ['PLANNED_NOT_EXECUTED']);
  await api.runFlowRecoveryDraft({ runId, flowRecoveryDraftInput: draftInput });
  assert.equal((await api.getFlowRecoveryOperation({ operationId })).state, 'OUTCOME_UNKNOWN');
  assert.deepEqual(calls.map(({ init }) => init.method), ['GET', 'GET', 'GET', 'POST', 'GET']);
  assert.match(calls[0].url, /\/recovery\/review$/);
  assert.match(calls[1].url, /page=2&size=20$/);
  assert.match(calls[2].url, /dependencies\/version%2Fkey$/);
  assert.match(calls[3].url, /\/recovery\/draft-run$/);
  assert.deepEqual(JSON.parse(calls[3].init.body), draftInput);
  assert.equal(calls[4].url, `https://example.test/test/flow/run/recovery-operations/${operationId}`);
  for (const { init } of calls) assert.equal(init.headers.Authorization, 'Bearer fixture-authority');
});

test('editable restore and copy preserve the typed draft and mode without retrying writes', async () => {
  const calls = [];
  const api = new sdk.FlowsApi(new sdk.Configuration({basePath:'https://example.test', accessToken:'fixture-authority',
    fetchApi:async (url, init)=>{
      calls.push({url,init});
      return new Response(JSON.stringify({...operation,mode:'RESTORE'}),{status:202,headers:{'Content-Type':'application/json'}});
    }}));
  const body = draftInput;
  const request = {runId,idempotencyKey:key,flowRecoveryDraftInput:body};
  await api.restoreFlowRecoveryDraft(request);
  await api.getFlowRecoveryOperation({operationId});
  await api.restoreFlowRecoveryDraft(request);
  await api.copyFlowRecoveryDraft({...request,flowRecoveryDraftInput:{...body,mode:'COPY',draft:{...body.draft,name:'Independent checkout'}}});
  assert.deepEqual(calls.map(({init})=>init.method),['POST','GET','POST','POST']);
  assert.match(calls[0].url,/\/recovery\/restore$/); assert.match(calls[3].url,/\/recovery\/copy$/);
  assert.deepEqual(JSON.parse(calls[0].init.body),body);
  assert.equal(calls[0].init.body,calls[2].init.body);
  assert.equal(calls[0].init.headers['Idempotency-Key'],key);
  assert.equal(JSON.parse(calls[3].init.body).mode,'COPY');
});
