import { SignIn } from '@stackframe/stack'
import Link from 'next/link'
import React from 'react'

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-indigo-100">
      <div className="max-w-md w-full space-y-8 border p-8 rounded-2xl bg-white/60 border-blue-100">
        <SignIn />
        <Link href="/" className="flex items-center justify-center text-sm underline hover:text-indigo-500">
          Go Back Home
        </Link>
      </div>
    </div>
  )
}
