"use client";

import { useEffect, useRef, useCallback } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { Vector3 } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Keyframe de câmera: posição da câmera e ponto para onde ela olha */
interface CameraKeyframe {
  progress: number; // 0.0 a 1.0
  position: [number, number, number];
  target: [number, number, number];
}

/**
 * [EDITÁVEL]: Ajuste as coordenadas abaixo quando trocar o placeholder pelo modelo real.
 * Cada keyframe define a posição e o alvo da câmera em um ponto do scroll.
 */
const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // Vista geral inicial
  { progress: 0.0, position: [0, 1.0, 10], target: [0, 0, 0] },
  // Zoom nos botões (lado direito do controle)
  { progress: 0.25, position: [4.0, 0.8, 4.0], target: [1.4, 0, 0] },
  // Zoom na tela (lado esquerdo superior)
  { progress: 0.5, position: [-3.0, 2.0, 4.0], target: [-1.0, 0.5, 0] },
  // Zoom no alto-falante (lado esquerdo inferior)
  { progress: 0.75, position: [-3.0, 0.1, 4.0], target: [1.0, -0.2, 0] },
  // Vista lateral (ergonomia)
  { progress: 1.0, position: [8.0, 3.0, 4.1], target: [0, 0, 0] },
];

interface ScrollCameraProps {
  /** ID da div que contém o scroll container */
  scrollContainerId: string;
  /** Callback com o progresso atual do scroll (0-1) */
  onProgressChange?: (progress: number) => void;
  /** Callback que informa se o container de scroll está visível */
  onVisibilityChange?: (inView: boolean) => void;
}

/**
 * Interpola suavemente um valor em direção a um alvo (lerp).
 * Factor entre 0 (sem movimento) e 1 (snap instantâneo).
 */
function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

/**
 * Componente que interpola a câmera do R3F com base no progresso do scroll.
 * 
 * CORREÇÃO PRINCIPAL: Em vez de depender de useState (que causa re-render do Canvas),
 * usa refs para tudo e interpola posições no useFrame com lerp para transições suaves.
 * Isso garante que ao scrollar para cima, a câmera volta suavemente em vez de saltar.
 */
export default function ScrollCamera({
  scrollContainerId,
  onProgressChange,
  onVisibilityChange,
}: ScrollCameraProps) {
  const { camera } = useThree();

  // Refs mutáveis — atualizadas pelo ScrollTrigger, lidas pelo useFrame.
  // Nunca causam re-render do componente React.
  const progressRef = useRef(0);
  const isReadyRef = useRef(false);

  // Posição e alvo ATUAIS da câmera (interpolados suavemente por frame)
  const currentPos = useRef(new Vector3(0, 1.0, 10));
  const currentTarget = useRef(new Vector3(0, 0, 0));

  // Posição e alvo DESEJADOS (calculados a partir do progresso do scroll)
  const desiredPos = useRef(new Vector3(0, 1.0, 10));
  const desiredTarget = useRef(new Vector3(0, 0, 0));

  // Armazena callbacks em refs para evitar dependências no useEffect
  const onProgressRef = useRef(onProgressChange);
  const onVisibilityRef = useRef(onVisibilityChange);

  useEffect(() => {
    onProgressRef.current = onProgressChange;
    onVisibilityRef.current = onVisibilityChange;
  });

  useEffect(() => {
    // Aguardar o DOM estar pronto
    const timer = setTimeout(() => {
      const container = document.getElementById(scrollContainerId);
      if (!container) return;

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          onProgressRef.current?.(self.progress);
        },
        onToggle: (self) => {
          onVisibilityRef.current?.(self.isActive);
        },
      });

      isReadyRef.current = true;
    }, 200);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [scrollContainerId]);

  /**
   * Calcula a posição e alvo desejados para um dado progresso de scroll,
   * interpola entre os dois keyframes mais próximos.
   */
  const computeKeyframeInterpolation = useCallback(
    (
      progress: number,
      outPos: Vector3,
      outTarget: Vector3
    ) => {
      // Encontrar os dois keyframes entre os quais estamos
      let fromIdx = 0;
      for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
        if (progress >= CAMERA_KEYFRAMES[i].progress) {
          fromIdx = i;
        }
      }
      const toIdx = Math.min(fromIdx + 1, CAMERA_KEYFRAMES.length - 1);

      const from = CAMERA_KEYFRAMES[fromIdx];
      const to = CAMERA_KEYFRAMES[toIdx];

      // Calcular progresso local entre os dois keyframes
      const range = to.progress - from.progress;
      const localProgress =
        range > 0 ? Math.max(0, Math.min(1, (progress - from.progress) / range)) : 0;

      // Easing suave (ease in-out quadrático)
      const eased =
        localProgress < 0.5
          ? 2 * localProgress * localProgress
          : 1 - Math.pow(-2 * localProgress + 2, 2) / 2;

      outPos.set(
        from.position[0] + (to.position[0] - from.position[0]) * eased,
        from.position[1] + (to.position[1] - from.position[1]) * eased,
        from.position[2] + (to.position[2] - from.position[2]) * eased
      );

      outTarget.set(
        from.target[0] + (to.target[0] - from.target[0]) * eased,
        from.target[1] + (to.target[1] - from.target[1]) * eased,
        from.target[2] + (to.target[2] - from.target[2]) * eased
      );
    },
    []
  );

  useFrame(() => {
    if (!isReadyRef.current) return;

    const progress = progressRef.current;

    // 1. Calcular posição desejada baseada no progresso atual
    computeKeyframeInterpolation(progress, desiredPos.current, desiredTarget.current);

    // 2. Interpolar suavemente a posição ATUAL em direção à DESEJADA.
    //    Fator 0.08 = transição suave (~12 frames para convergir).
    //    Isso é o que ELIMINA o flash branco: em vez de saltar a câmera,
    //    ela desliza suavemente, evitando frames onde a câmera estaria
    //    numa posição inválida (dentro do objeto ou atrás dele).
    const smoothFactor = 0.08;

    currentPos.current.x = lerp(currentPos.current.x, desiredPos.current.x, smoothFactor);
    currentPos.current.y = lerp(currentPos.current.y, desiredPos.current.y, smoothFactor);
    currentPos.current.z = lerp(currentPos.current.z, desiredPos.current.z, smoothFactor);

    currentTarget.current.x = lerp(currentTarget.current.x, desiredTarget.current.x, smoothFactor);
    currentTarget.current.y = lerp(currentTarget.current.y, desiredTarget.current.y, smoothFactor);
    currentTarget.current.z = lerp(currentTarget.current.z, desiredTarget.current.z, smoothFactor);

    // 3. Aplicar na câmera
    camera.position.copy(currentPos.current);
    camera.lookAt(currentTarget.current);
  });

  return null;
}
