# Simulador de Distribución Geométrica — Control de Equipaje

Aplicación web interactiva que modela revisiones de equipaje en un aeropuerto mediante la distribución geométrica. Permite calcular la probabilidad de que una secuencia de pasajeros pase sin incidentes antes de la primera detección y estimar el valor esperado de revisiones previas.

> **Demo en vivo:** (https://cindycastillo215.github.io/simulador-distribucion-geometrica/)

## Modelo Matemático

Sea $X$ la variable aleatoria discreta que representa el número de personas que cruzan sin incidentes **antes** de detectar un objeto cuestionable, con probabilidad constante de detección $p \in (0, 1)$ y complemento $q = 1 - p$:

* **Probabilidad puntual:**
  $$P(X = k) = q^{k} \cdot p, \quad k \in \{0, 1, 2, \dots\}$$
* **Valor esperado:**
  $$E[X] = \frac{1 - p}{p}$$

## Funcionalidades

* Cálculo instantáneo de $P(X = k)$ en formato decimal y porcentual, junto con el valor esperado $E[X]$.
* Validación de rango para la probabilidad ($0 < p < 100$) y verificación de enteros no negativos para $k$.
