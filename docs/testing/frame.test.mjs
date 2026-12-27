import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'
import { test } from 'node:test'

const doc = readFileSync(new URL('../ai/Detection_Algorithm.md', import.meta.url), 'utf8')
const code = doc.split('```js')[1].split('```')[0]
function start() {
  const handle = runInNewContext(code + '\nhandle')
  handle({type: 'START', session: 1})
  let id = 0
  return (signs, options = {}) => handle({
    type: 'FRAME', session: 1, id: ++id, signs, faceOK: true, ...options
  })
}

for (const [key, limit, ids] of [['EYE',45,'F01/F02'],['YAWN',45,'F03/F04'],['NOD',60,'F05/F06']]) {
  test(ids + ' ' + key, () => {
    const frame = start()
    for (let i = 1; i <= limit + 1; i++) {
      const r = frame({EYE:false, YAWN:false, NOD:false, [key]:true})
      assert.equal(r.count[key], Math.min(i, limit))
      assert.deepEqual([...r.alerts], i === limit ? [key] : [])
    }
  })
}

const all = {EYE:true, YAWN:true, NOD:true}
test('F07 independent reset', () => {
  const frame = start()
  for (let i=0; i<30; i++) frame(all)
  assert.equal(frame({...all, EYE:false}).count.EYE, 0)
  for (let i=1; i<=20; i++) {
    const r = frame(all)
    assert.equal(r.count.EYE, i)
    assert.equal(r.count.NOD, i+31)
    assert.equal(r.alerts.includes('EYE'), false)
  }
})
test('F08 face lost', () => {
  const frame = start()
  frame(all)
  assert.deepEqual(Object.values(frame(all, {faceOK:false}).count), [0,0,0])
  assert.deepEqual(Object.values(frame(all).count), [1,1,1])
})
test('TC18/19 duplicate and missing frames', () => {
  const frame = start()
  for (let i=0; i<44; i++) frame(all)
  assert.equal(frame(all, {id:44}), null)
  assert.deepEqual([...frame(all, {id:45}).alerts], ['EYE','YAWN'])
  assert.deepEqual(Object.values(frame(all, {id:47}).count), [1,1,1])
})
