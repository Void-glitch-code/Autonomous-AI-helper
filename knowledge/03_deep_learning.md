# Deep Learning Foundations

## Neurons and layers
A basic neuron computes a weighted sum plus a bias, then applies an activation function: a = f(Wx + b). A neural network composes layers of these transformations. The weights and biases are parameters learned during training.

A linear layer alone cannot represent arbitrary nonlinear decision boundaries. Nonlinear activations such as ReLU, GELU or sigmoid allow networks to represent more complex functions. ReLU is max(0, x); sigmoid maps values to (0, 1); softmax converts a vector of logits into a probability distribution.

## Loss functions and optimization
A loss function measures mismatch between predictions and targets. Mean squared error is common for regression. Cross-entropy is common for classification. The optimizer updates parameters to reduce the loss.

Gradient descent updates parameters in the direction opposite the gradient. Stochastic or mini-batch gradient descent estimates gradients using subsets of data. Learning rate controls step size: too high can cause unstable training; too low can make learning slow.

## Backpropagation
Backpropagation applies the chain rule to compute derivatives of the loss with respect to each parameter. The forward pass computes predictions and loss. The backward pass computes gradients. The optimizer then updates parameters. Gradients are not the same as parameter updates: the optimizer uses gradients together with its update rule and state.

For a computational graph, the derivative of the loss with respect to an earlier operation is computed by multiplying local derivatives along paths and summing contributions from multiple paths.

## Training loop
A typical training iteration is: set training mode, clear old gradients, run the forward pass, compute loss, call backward, update parameters, and track metrics. Validation should run without gradient computation and should not update model parameters. Keep training and validation data separate.

Monitor both training and validation loss. If training loss falls while validation loss rises, overfitting is a likely explanation. Save checkpoints and record random seeds, configurations and dataset versions to improve reproducibility.

## Common architectures
A multilayer perceptron processes fixed-size feature vectors. Convolutional neural networks use local receptive fields and shared filters, making them useful for spatial data such as images. Recurrent neural networks process sequences with recurrent state. Transformers use attention to mix information across sequence positions and are widely used for language, vision and multimodal tasks.

## Attention and transformers
Scaled dot-product attention computes softmax(QKᵀ / sqrt(d_k))V. Queries and keys determine attention weights; values are combined using those weights. Multi-head attention runs several attention operations in parallel and combines their outputs.

A transformer block commonly includes attention, a feed-forward network, residual connections and normalization. In a decoder-only language model, a causal mask prevents a token from attending to future tokens during next-token prediction.

## Overfitting controls
Common controls include more representative data, data augmentation, weight decay, dropout, early stopping, smaller model capacity and careful validation. Data augmentation should preserve the label semantics. Dropout is generally active during training and disabled during evaluation.
