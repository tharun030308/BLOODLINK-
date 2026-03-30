

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"
import {
getFirestore,
doc,
setDoc,
updateDoc,
getDoc,
collection,
query,
where,
getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"

const firebaseConfig = {
apiKey:"XXX",
authDomain:"XXX",
projectId:"XXX",
storageBucket:"XXX",
messagingSenderId:"XXX",
appId:"XXX"
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

window.db = db
window.doc = doc
window.setDoc = setDoc
window.updateDoc = updateDoc
window.getDoc = getDoc
window.collection = collection
window.query = query
window.where = where
window.getDocs = getDocs
