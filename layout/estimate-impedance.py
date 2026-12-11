import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve

EPS0 = 8.8541878128e-12
LIGHT = 299792458.0

def capacitance(width, gap, step, vacuum):
    # Use the half cross section with the odd-mode symmetry plane at x=0.
    depth=.1164
    copper=.035
    x=np.arange(0,1.0+step,step)
    y=np.arange(-depth,1.0+step,step)
    xx,yy=np.meshgrid(x,y)
    strip=(xx>=gap/2)&(xx<=gap/2+width)&(yy>=0)&(yy<=copper)
    over_substrate=(yy>=0)&(yy<.03048)
    over_trace=(xx>=gap/2)&(xx<=gap/2+width)&(yy>copper)&(yy<=copper+.01524)
    dielectric=np.where(yy<0,4.16,np.where(over_substrate|over_trace,3.8,1.))
    if vacuum:dielectric[:]=1.
    fixed=strip.copy()
    fixed[[0,-1],:]=True
    fixed[:,[0,-1]]=True
    potential=np.where(strip,.5,0.).ravel()
    nodes=np.arange(fixed.size).reshape(fixed.shape)
    free=~fixed.ravel()
    i=np.concatenate((nodes[:,:-1].ravel(),nodes[:-1,:].ravel()))
    j=np.concatenate((nodes[:,1:].ravel(),nodes[1:,:].ravel()))
    media=dielectric.ravel()
    a,b=media[i],media[j]
    conductance=2*a*b/(a+b)
    matrix=coo_matrix((np.tile(conductance,4)*np.repeat([1,1,-1,-1],len(i)),
        (np.concatenate((i,j,i,j)),np.concatenate((i,j,j,i)))),
        shape=(fixed.size,fixed.size)).tocsr()
    potential[free]=spsolve(matrix[free][:,free],-(matrix @ potential)[free])
    return 2*EPS0*np.sum(conductance*(potential[i]-potential[j])**2)

for step in (0.004, 0.0025):
    for name, width, gap in [('USB',.18,.22),('Ethernet',.15,.21)]:
        c = capacitance(width, gap, step, False)
        c0 = capacitance(width, gap, step, True)
        impedance = 1 / (LIGHT * np.sqrt(c * c0))
        print(f"{name} at {step * 1_000:g} µm grid: {impedance:.1f} Ω", flush=True)
