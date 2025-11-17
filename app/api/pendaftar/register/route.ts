import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // Cek apakah email sudah dipakai
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: "Email sudah terdaftar" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Simpan ke tabel User
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role: "PENDAFTAR",
      },
    });

    return NextResponse.json({
      message: "Registrasi berhasil",
      user: { id: user.id, email: user.email },
    });
  } catch (error) {
    console.error("Error register pendaftar:", error);
    return NextResponse.json({ error: "Terjadi kesalahan" }, { status: 500 });
  }
}
