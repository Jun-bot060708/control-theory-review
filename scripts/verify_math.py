# -*- coding: utf-8 -*-
"""独立数值与代数验算全部 15 道群文件原题"""
import cmath
import math
import sys


def assert_close(a, b, tol=1e-6, msg=""):
    if abs(a - b) > tol:
        raise AssertionError(f"{msg}: {a} != {b} (diff={abs(a-b)})")


def verify_all():
    # P01: RC series G(s) = 1 / (RCs + 1)
    R, C = 2.0, 0.5
    for s in [1 + 2j, 3 - 1.5j]:
        z_c = 1 / (s * C)
        g_circuit = z_c / (R + z_c)
        g_formula = 1 / (R * C * s + 1)
        assert_close(g_circuit, g_formula, msg="P01 RC")

    # P02: RLC series G(s) = 1 / (LC s^2 + R1 C s + 1)
    R1, L, C = 3.0, 0.4, 0.25
    for s in [0.5 + 3j, 2 - 1j]:
        z_c = 1 / (s * C)
        g_circuit = z_c / (R1 + s * L + z_c)
        g_formula = 1 / (L * C * s**2 + R1 * C * s + 1)
        assert_close(g_circuit, g_formula, msg="P02 RLC")

    # P03: RC parallel (R1 || C) + R2 -> (R1 R2 C s + R2) / (R1 R2 C s + R1 + R2)
    R1, R2, C = 4.0, 6.0, 0.5
    for s in [1 + 1j, 2 + 5j]:
        z1 = 1 / (1 / R1 + s * C)
        g_circuit = R2 / (z1 + R2)
        g_formula = (R1 * R2 * C * s + R2) / (R1 * R2 * C * s + R1 + R2)
        assert_close(g_circuit, g_formula, msg="P03 RC parallel")

    # P04: Mixed RLC (R1 + C) + (L || R2)
    R1, R2, L, C = 2.0, 5.0, 0.3, 0.2
    for s in [1 + 2j, 4 - 3j]:
        zp = (R2 * s * L) / (R2 + s * L)
        g_circuit = zp / (R1 + 1 / (s * C) + zp)
        g_formula = (R2 * L * C * s**2) / (L * C * (R1 + R2) * s**2 + (R1 * R2 * C + L) * s + R2)
        assert_close(g_circuit, g_formula, msg="P04 Mixed RLC")

    # P05: Mason Ex03: (G1 G2 + G3 G2) / (1 + G1 G2 H2 + G2 H1)
    G1, G2, G3, H1, H2 = 1.2 + 0.3j, 0.8 - 0.2j, 0.5, 0.4, 0.7
    # Solve node equations directly:
    # e1 = R - H2*C; e2 = G1*e1 + G3*R - H1*C; C = G2*e2
    # => C/G2 = G1*(R - H2*C) + G3*R - H1*C => C*(1/G2 + G1*H2 + H1) = (G1 + G3)*R
    c_over_r_direct = (G1 + G3) / (1 / G2 + G1 * H2 + H1)
    c_over_r_mason = (G1 * G2 + G3 * G2) / (1 + G1 * G2 * H2 + G2 * H1)
    assert_close(c_over_r_direct, c_over_r_mason, msg="P05 Mason")

    # P06: Multi-loop Ex04: Y/R = G1G2G3G4 / (1 - G3G4H1 + G2G3H2 + G1G2G3G4H3)
    G1, G2, G3, G4 = 1.1, 0.9, 1.3, 0.7
    H1, H2, H3 = 0.2, 0.4, 0.3
    # Direct node equations:
    # u1 = R - H3*Y; x2 = G1*u1 - H2*x3; x3 = G2*x2; x4 = x3 + H1*Y; x3_out = G3*x4; Y = G4*x3_out
    #Wait: H2 takes from AFTER G3 (x3_out)! Let's re-verify:
    # Let sig_after_G3 = x3_out; Y = G4 * x3_out; x3_out = G3 * (G2*(G1*(R - H3*Y) - H2*x3_out) + H1*Y)
    # Using Y/G4 = x3_out:
    # Y/G4 = G3*G2*G1*(R - H3*Y) - G3*G2*H2*(Y/G4) + G3*H1*Y
    # Y*(1/G4 + G1*G2*G3*H3 + G2*G3*H2/G4 - G3*H1) = G1*G2*G3*R
    # Multiply by G4: Y*(1 - G3*G4*H1 + G2*G3*H2 + G1*G2*G3*G4*H3) = G1*G2*G3*G4*R
    y_over_r_direct = (G1 * G2 * G3) / (1 / G4 + G1 * G2 * G3 * H3 + G2 * G3 * H2 / G4 - G3 * H1)
    y_over_r_formula = (G1 * G2 * G3 * G4) / (1 - G3 * G4 * H1 + G2 * G3 * H2 + G1 * G2 * G3 * G4 * H3)
    assert_close(y_over_r_direct, y_over_r_formula, msg="P06 Ex04")

    # P07: 2.12 (x is AFTER the 3rd summing point with -H2*C)
    G1, G2, G3, G4, H1, H2 = 1.5, 0.8, 1.2, 0.6, 0.3, 0.5
    # Direct node equations:
    # x = G1*(R - C - H1*y) - H2*C,  y = G2*x,  C = G3*y + G4*x
    # => x*(1 + G1*H1*G2) + (G1 + H2)*(G3*G2 + G4)*x = G1*R
    x_val = G1 / (1 + G1 * G2 * H1 + (G1 + H2) * (G2 * G3 + G4))
    c_direct = (G2 * G3 + G4) * x_val
    c_mason = (G1 * G2 * G3 + G1 * G4) / (1 + G1 * G2 * H1 + G1 * G2 * G3 + G2 * G3 * H2 + G4 * H2 + G1 * G4)
    assert_close(c_direct, c_mason, msg="P07 2.12")

    # P08: E2.5 Braking
    G0, G1, G2, H1, H2 = 2.0, 0.8, 1.4, 0.3, 0.5
    den = 1 + G0 * G1 * H1 + G0 * G2 * H2
    f1 = (G0 * G1) / den
    f2 = (G0 * G2) / den
    e = 1.0 - H1 * f1 - H2 * f2
    assert_close(G0 * G1 * e, f1, msg="P08 F1")
    assert_close(G0 * G2 * e, f2, msg="P08 F2")

    # P09: Routh q(s) = s^3 + 2s^2 + 4s + K -> 0 < K < 8
    for K in [0.1, 4.0, 7.9]:
        assert (8 - K) / 2 > 0 and K > 0
    for K in [0.0, 8.0, 9.0]:
        assert not ((8 - K) / 2 > 0 and K > 0)

    # P10: 2nd order wn=4, zeta=0.8 -> K1=16, K2=0.275, PO=1.52%, Ts(5%)=0.9375
    wn, zeta = 4.0, 0.8
    K1 = wn**2
    K2 = (2 * zeta * wn - 2) / K1
    assert_close(K1, 16.0, msg="P10 K1")
    assert_close(K2, 0.275, msg="P10 K2")
    po = math.exp(-math.pi * zeta / math.sqrt(1 - zeta**2)) * 100
    assert_close(po, 1.5163, tol=1e-3, msg="P10 PO")
    ts5 = 3 / (zeta * wn)
    assert_close(ts5, 0.9375, msg="P10 Ts 5%")

    # Review outline P3 example: G(s)=4/[s(s+1)]
    wn_ex, zeta_ex = 2.0, 0.25
    po_ex = math.exp(-math.pi * zeta_ex / math.sqrt(1 - zeta_ex**2)) * 100
    assert_close(po_ex, 44.43, tol=0.05, msg="Outline 2nd order PO")

    # P11: G(s) = 10/[s(s+4)]
    Kv_11 = 10.0 / 4.0
    assert_close(1 / Kv_11, 0.4, msg="P11 ramp ess")

    # P12: G(s) = 50/[s(s+2)(s+25)]
    # s^3 + 27 s^2 + 50 s + 50 = 0
    assert (27 * 50 - 50) / 27 > 0
    Kv_12 = 50.0 / (2 * 25)
    assert_close(1 / Kv_12, 1.0, msg="P12 ramp ess")

    # P13: G(s) = 100 / [(1+s)(1+0.01s)]
    g10 = 100 / ((1 + 10j) * (1 + 0.1j))
    phase10 = math.degrees(cmath.phase(g10))
    assert_close(phase10, -90.0, msg="P13 phase at w=10")

    # P14: G(s) = 12.5 / [s(1+0.5s)]
    # Asymptotic crossing at w=5: 12.5 / (5 * 0.5 * 5) = 1
    assert_close(12.5 / (5 * 0.5 * 5), 1.0, msg="P14 asym crossing")
    K_exact = 5 * math.sqrt(1 + (0.5 * 5) ** 2)
    assert_close(K_exact, 13.4629, tol=1e-3, msg="P14 exact K")

    # P15: G(s) = 10 / [(s+1)(s+8)]
    g0 = 10 / (1 * 8)
    assert_close(g0, 1.25, msg="P15 DC gain")
    w_cross = math.sqrt(8)
    gw = 10 / ((1 + 1j * w_cross) * (8 + 1j * w_cross))
    assert_close(gw.real, 0.0, msg="P15 imag axis crossing Re=0")
    assert_close(gw.imag, -10 / (9 * w_cross), msg="P15 imag crossing Im")

    print("[OK] All 15 problems passed independent algebraic & numerical verification.")


if __name__ == "__main__":
    try:
        verify_all()
    except AssertionError as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        sys.exit(1)
