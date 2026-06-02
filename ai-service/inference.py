from __future__ import annotations

import pickle
from functools import lru_cache
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd
import tensorflow as tf


BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "teemo_model.keras"
SCALER_PATH = BASE_DIR / "scaler.pkl"

feature_cols = [
    "Biaya_Rata_Rata",
    "Domain_Akademik",
    "Domain_Bisnis_Karir",
    "Domain_Olahraga_E-Sport",
    "Domain_Seni_Kreatif",
    "Domain_Teknologi",
    "Domain_Umum_Lainnya",
    "Jenjang_Encoded",
    "Is_Online",
    "Is_Offline",
]

OUTPUT_COLS = [
    "_id",
    "title",
    "category",
    "image",
    "deadline",
    "academicLevel",
    "organizerName",
    "registrationFee",
]


class CosineSimilarityLayer(tf.keras.layers.Layer):
    def call(self, inputs: list[tf.Tensor]) -> tf.Tensor:
        user_vec, event_vec = inputs
        user_vec = tf.nn.l2_normalize(user_vec, axis=1)
        event_vec = tf.nn.l2_normalize(event_vec, axis=1)
        return tf.reduce_sum(user_vec * event_vec, axis=1, keepdims=True)


@lru_cache(maxsize=1)
def _load_artifacts() -> tuple[tf.keras.Model, Any]:
    model = tf.keras.models.load_model(
        MODEL_PATH,
        compile=False,
        custom_objects={
            "CosineSimilarityLayer":
            CosineSimilarityLayer
        },
    )

    with open(SCALER_PATH, "rb") as f:
        scaler = pickle.load(f)

    return model, scaler


def convert_competitions_to_df(
    competitions: list[dict]
) -> pd.DataFrame:

    rows = []

    for comp in competitions:

        category = comp.get("category", "")
        mode = comp.get("competitionMode", "")
        academic = comp.get("academicLevel", "")

        row = {

            "Biaya_Rata_Rata":
                comp.get(
                    "registrationFee",
                    0
                ),

            "Domain_Akademik":
                1 if category in [
                    "Olimpiade",
                    "Paper",
                    "Esai",
                    "Karya Tulis Ilmiah",
                ] else 0,

            "Domain_Bisnis_Karir":
                1 if category in [
                    "Bisnis",
                    "Trading",
                    "Pajak",
                    "Keuangan",
                ] else 0,

            "Domain_Olahraga_E-Sport":
                1 if category in [
                    "E-sport",
                    "Olahraga",
                ] else 0,

            "Domain_Seni_Kreatif":
                1 if category in [
                    "Desain",
                    "Fotografi",
                    "Musik",
                    "Poster",
                    "Videografi/Film",
                ] else 0,

            "Domain_Teknologi":
                1 if category in [
                    "IT",
                    "Robot",
                    "UI/UX",
                    "Teknik",
                    "Statistika/Data",
                ] else 0,

            "Domain_Umum_Lainnya":
                1 if category in [
                    "Lainnya",
                    "Seminar",
                    "Pelatihan",
                ] else 0,

            "Jenjang_Encoded":
                {
                    "TK": 0,
                    "SD": 1,
                    "SMP": 2,
                    "SMA": 3,
                    "Mahasiswa": 4,
                    "Umum": 5,
                }.get(academic, 5),

            "Is_Online":
                1 if mode in [
                    "online",
                    "online & offline",
                ] else 0,

            "Is_Offline":
                1 if mode in [
                    "offline",
                    "online & offline",
                ] else 0,
        }

        rows.append(row)

    return pd.DataFrame(rows)


def _validate_user_profile(user_profile: dict) -> None:
    missing = [col for col in feature_cols if col not in user_profile]

    if missing:
        raise ValueError(f"Missing user_profile keys: {missing}")



def get_top_n_recommendations(user_profile: dict, competitions: list[dict],n: int = 5) -> list[dict]:

    _validate_user_profile(user_profile)

    if not competitions: return []

    competitions_df = pd.DataFrame(competitions)

    feature_df = convert_competitions_to_df(competitions)

    model, scaler = _load_artifacts()

    event_features = scaler.transform(
        feature_df[feature_cols]
    ).astype(np.float32)

    n = max(1, min(int(n),len(competitions_df)))

    user_raw = pd.DataFrame([
        {
            col: user_profile[col]
            for col in feature_cols
        }
    ])

    user_features = scaler.transform(user_raw).astype(np.float32)

    user_features = np.repeat(user_features,len(event_features),axis=0)

    scores = model.predict([user_features, event_features], verbose=0).reshape(-1)

    top_indices = np.argsort(scores)[::-1][:n]

    recommendations = []

    for idx in top_indices:
        raw_item = competitions_df.iloc[int(idx)].to_dict()
        item = {key: raw_item.get(key)for key in OUTPUT_COLS}
        item["registrationFee"] = float(item.get("registrationFee", 0))
        item["score"] = float(scores[int(idx)])

        recommendations.append(item)

    return recommendations