// Firebase pieces Ante needs, bundled into one file so the app does not depend on a CDN.
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager, memoryLocalCache,
  doc, collection, getDoc, setDoc, deleteDoc, onSnapshot
} from 'firebase/firestore';

// Wraps Firestore in the small store interface the app was written against:
// db.doc(path).get/set/delete/onSnapshot and db.collection(path).onSnapshot.
// Listeners also report when data is confirmed by the server, which the app uses to know a table has loaded.
function wrapSnap(s) {
  return { exists: s.exists(), data: () => s.data(), metadata: { fromCache: s.metadata.fromCache } };
}

async function connect(config) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  let fs;
  try {
    fs = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  } catch (e) {
    fs = initializeFirestore(app, { localCache: memoryLocalCache() });
  }
  const user = await new Promise((resolve, reject) => {
    const stop = onAuthStateChanged(auth, u => {
      if (u) { stop(); resolve(u); }
    }, reject);
    signInAnonymously(auth).catch(reject);
  });
  const db = {
    doc: p => {
      const r = doc(fs, p);
      return {
        get: async () => wrapSnap(await getDoc(r)),
        set: d => setDoc(r, d),
        delete: () => deleteDoc(r),
        onSnapshot: (cb, err) => onSnapshot(r, { includeMetadataChanges: true }, s => cb(wrapSnap(s)), err)
      };
    },
    collection: p => {
      const r = collection(fs, p);
      return {
        onSnapshot: (cb, err) => onSnapshot(r, { includeMetadataChanges: true }, q => cb({ metadata: { fromCache: q.metadata.fromCache }, docs: q.docs.map(wrapSnap) }), err)
      };
    }
  };
  return { db, uid: user.uid };
}

window.AnteFB = { connect };
