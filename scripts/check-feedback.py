"""Verify the homepage plot against the Python example and the PathView model."""

import json
import runpy
from pathlib import Path

import matplotlib
import numpy as np

matplotlib.use("Agg")

root = Path(__file__).resolve().parents[1]
example = runpy.run_path(root / "src/lib/ui/feedback.py")
model = json.loads((root / "static/examples/exponential-decay.pvm").read_text())
plot = json.loads((root / "src/lib/components/feedback.json").read_text())

graph = model["graph"]
names = {node["id"]: node["name"] for node in graph["nodes"]}
assert {node["name"]: node["type"] for node in graph["nodes"]} == {
    name: type(example[name]).__name__ for name in ("x", "gain", "out")
}
assert sorted(
    (names[edge["sourceNodeId"]], names[edge["targetNodeId"]])
    for edge in graph["connections"]
) == [("gain", "x"), ("x", "gain"), ("x", "out")]

params = {node["name"]: node["params"] for node in graph["nodes"]}
settings = model["simulationSettings"]
t, (x,) = example["out"].read()
dt = float(settings["dt"])
gain = float(params["gain"]["gain"])
initial = float(params["x"]["initial_value"])
assert settings["solver"] == "SSPRK22"
np.testing.assert_allclose(t, np.arange(len(t)) * dt)
np.testing.assert_allclose(t[-1], [float(settings["duration"]), plot["ticks"][-1]])

# The stability polynomial gives the exact fixed-step SSPRK22 response.
z = dt * gain
reference = initial * (1 + z + z**2 / 2) ** np.arange(len(t))
np.testing.assert_allclose(x, reference)
indices = np.linspace(0, len(t) - 1, len(plot["samples"]), dtype=int)
np.testing.assert_array_equal(np.round(x[indices], 6), plot["samples"])
print(f"Maximum error against the analytical solution: {max(abs(x - initial * np.exp(gain * t))):.3g}")
