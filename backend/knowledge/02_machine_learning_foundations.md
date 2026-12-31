# Machine Learning Foundations

## What machine learning does
Machine learning uses data to estimate patterns or decision rules that generalize to unseen examples. A typical supervised-learning dataset contains features X and targets y. Training estimates model parameters from a training set; validation supports model selection and hyperparameter tuning; a held-out test set estimates final generalization.

A model that performs well on training data but poorly on unseen data is overfitting. A model that performs poorly on both is underfitting. Generalization depends on data quality, representative sampling, suitable features, model capacity, regularization and evaluation design.

## Supervised and unsupervised learning
Classification predicts discrete labels, such as spam or not spam. Regression predicts continuous values, such as house prices. Clustering groups examples by similarity without supplied labels. Dimensionality reduction represents data with fewer variables while retaining useful structure.

Choose a task based on the target and the decision the system must support, not on which algorithm is fashionable.

## Train, validation and test discipline
Split data before fitting preprocessing steps. Fit scalers, imputers, feature selectors and encoders on training data only, then apply the learned transformation to validation and test data. Fitting preprocessing on the full dataset leaks information from evaluation data into training.

For time-dependent data, use chronological splits rather than random splits. For repeated observations from the same person, device or entity, consider group-based splitting so related observations do not appear in both training and test sets.

Cross-validation estimates performance across multiple splits and is useful when data is limited. It does not replace a final untouched test set when an unbiased final estimate is required.

## Metrics and class imbalance
Accuracy is the fraction of predictions that are correct. It can be misleading when classes are imbalanced. Precision is TP/(TP+FP): among predicted positives, how many are correct? Recall is TP/(TP+FN): among actual positives, how many were found? F1 is the harmonic mean of precision and recall.

ROC-AUC measures ranking across thresholds; PR-AUC is often more informative when the positive class is rare. For regression, MAE is the average absolute error, MSE averages squared error, and RMSE is the square root of MSE. Choose metrics based on error costs and the operational objective.

## Bias, variance and regularization
High bias means a model is too constrained to capture important patterns. High variance means the fitted model is sensitive to the particular training sample. More data, simpler models, regularization and careful validation can help manage the trade-off.

L1 regularization encourages sparse coefficients; L2 regularization penalizes large coefficients smoothly. Tree depth limits, minimum leaf sizes, dropout and early stopping are other ways to constrain model complexity.

## Feature engineering and preprocessing
Inspect distributions, missingness, outliers, units and categorical values. Scaling matters for distance-based and gradient-based methods such as k-nearest neighbors, support vector machines and many neural networks. Tree-based models are generally less sensitive to monotonic feature scaling.

One-hot encoding represents categories with indicator columns. Ordinal encoding is appropriate only when category order is meaningful. Imputation should be learned from training data. Feature engineering must be evaluated with leakage-safe splits.

## Model selection workflow
Start with a simple baseline. Define the target, split strategy and metric. Train a baseline, inspect errors, compare a small set of appropriate models, tune on validation data, and evaluate once on the test set. Record data versions, code, hyperparameters, metrics and known limitations.

A model should be selected for reliable performance, latency, interpretability, cost, maintainability and the consequences of its errors—not only for one headline score.
