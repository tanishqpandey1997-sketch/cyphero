import * as React from "react";
import { onAuthStateChanged, signOut as fbSignOut, type User } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import {
  replaceRequests,
  setMeProfile,
  setRequestSync,
  type City,
  type MeProfile,
  type Role,
} from "@/data/artists";
import { mergeRead, setReadSync } from "@/data/guides";
import { setMe } from "@/data/roomStore";

export interface Profile extends MeProfile {
  name: string;
  handle: string;
}

interface AuthState {
  /** false until Firebase has told us whether someone is signed in */
  ready: boolean;
  user: User | null;
  /** null while loading or when a new account hasn't finished setup */
  profile: Profile | null;
  profileLoaded: boolean;
  saveProfile: (p: Profile) => Promise<void>;
  signOut: () => Promise<void>;
}

const Ctx = React.createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = React.useState(false);
  const [user, setUser] = React.useState<User | null>(null);
  const [profile, setProfile] = React.useState<Profile | null>(null);
  const [profileLoaded, setProfileLoaded] = React.useState(false);

  React.useEffect(() => onAuthStateChanged(auth, (u) => {
    setUser(u);
    setReady(true);
  }), []);

  // Profile: live, so edits from another device show up here too
  React.useEffect(() => {
    setProfile(null);
    setProfileLoaded(false);
    if (!user) {
      setMe("You");
      return;
    }
    return onSnapshot(
      doc(db, "users", user.uid),
      (snap) => {
        const p = snap.exists() ? (snap.data() as Profile) : null;
        setProfile(p);
        setProfileLoaded(true);
        if (p) {
          setMeProfile({ role: p.role, city: p.city, lookingFor: p.lookingFor });
          setMe(p.name);
        }
      },
      () => setProfileLoaded(true),
    );
  }, [user]);

  // Connect requests and learn progress: load once, then write through
  React.useEffect(() => {
    if (!user) {
      setRequestSync(null);
      setReadSync(null);
      replaceRequests([]);
      return;
    }
    const uid = user.uid;
    void getDocs(query(collection(db, "connections"), where("from", "==", uid))).then((res) =>
      replaceRequests(res.docs.map((d) => d.data().to as string)),
    ).catch(() => {});
    void getDoc(doc(db, "private", uid)).then((snap) => {
      const saved = (snap.data()?.readGuides as string[] | undefined) ?? [];
      mergeRead(saved);
    }).catch(() => {});

    setRequestSync({
      save: (to, d) =>
        void setDoc(doc(db, "connections", `${uid}_${to}`), {
          from: uid,
          to,
          intent: d.intent,
          message: d.message,
          createdAt: serverTimestamp(),
        }).catch(() => {}),
      remove: (to) => void deleteDoc(doc(db, "connections", `${uid}_${to}`)).catch(() => {}),
    });
    setReadSync((slugs) => void setDoc(doc(db, "private", uid), { readGuides: slugs }, { merge: true }).catch(() => {}));
  }, [user]);

  const saveProfile = React.useCallback(
    async (p: Profile) => {
      if (!user) throw new Error("Not signed in");
      const ref = doc(db, "users", user.uid);
      const existing = await getDoc(ref);
      await setDoc(ref, {
        name: p.name.trim(),
        handle: p.handle.trim(),
        role: p.role as Role,
        city: p.city as City,
        lookingFor: p.lookingFor,
        createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    },
    [user],
  );

  const value = React.useMemo<AuthState>(
    () => ({ ready, user, profile, profileLoaded, saveProfile, signOut: () => fbSignOut(auth) }),
    [ready, user, profile, profileLoaded, saveProfile],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

/** Name to show for the current person: their profile, else "there". */
export function useDisplayName() {
  const { profile, user } = useAuth();
  return profile?.name || user?.displayName || "";
}
