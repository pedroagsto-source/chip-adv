"""Confere CPF, CNPJ e número CNJ de um texto: dígitos verificadores e formato.
uso: python3 identificadores.py arquivo.txt   (ou lendo da entrada padrão)
Só calcula; não consulta nenhum sistema."""
import re, sys

def dv_cpf(d):
    for n in (9, 10):
        s = sum(int(d[i]) * (n + 1 - i) for i in range(n))
        r = (s * 10) % 11
        if r == 10: r = 0
        if r != int(d[n]): return False
    return True

def dv_cnpj(d):
    pesos1 = [5,4,3,2,9,8,7,6,5,4,3,2]; pesos2 = [6] + pesos1
    for pesos, pos in ((pesos1, 12), (pesos2, 13)):
        s = sum(int(d[i]) * pesos[i] for i in range(pos))
        r = s % 11; dv = 0 if r < 2 else 11 - r
        if dv != int(d[pos]): return False
    return True

def dv_cnj(num):
    # NNNNNNN-DD.AAAA.J.TR.OOOO : DD = 98 - (NNNNNNN AAAA J TR OOOO + "00") mod 97
    n, dd, resto = num[:7], num[8:10], num[11:]  # resto = AAAA.J.TR.OOOO
    aaaa, j, tr, oooo = resto.split('.')
    base = int(n + aaaa + j + tr + oooo + '00') % 97
    return int(dd) == 98 - base

def conferir(texto):
    achados = []
    for m in re.finditer(r'\b\d{3}\.\d{3}\.\d{3}-\d{2}\b', texto):
        d = re.sub(r'\D', '', m.group())
        achados.append(('CPF', m.group(), dv_cpf(d)))
    for m in re.finditer(r'\b\d{2}\.\d{3}\.\d{3}/\d{4}-\d{2}\b', texto):
        d = re.sub(r'\D', '', m.group())
        achados.append(('CNPJ', m.group(), dv_cnpj(d)))
    for m in re.finditer(r'\b\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}\b', texto):
        achados.append(('CNJ', m.group(), dv_cnj(m.group())))
    return achados

if __name__ == '__main__':
    t = open(sys.argv[1], encoding='utf-8').read() if len(sys.argv) > 1 else sys.stdin.read()
    for tipo, valor, ok in conferir(t):
        print(f"{tipo:5} {valor:26} {'OK' if ok else 'DIVERGENTE: dígito verificador não bate'}")
