'use client';

import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";
import { useAuthStore } from "@/lib/store/authStore";
import { updateMe } from "@/lib/api/clientApi";
import css from './EditProfilePage.module.css';