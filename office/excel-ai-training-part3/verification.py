import math
rows=[(x,z,10+x+10*z) for x in [10,20,40] for z in [1,5]]
def run(rows):
 mean=sum(x for x,z,y in rows)/6; w=[[0.,0.,0.],[0.,0.,0.]]; logs=[]
 for k in range(101):
  errors=[[a+b*(x-mean)/10+c*(z-3)/2-y for x,z,y in rows] for a,b,c in w]
  logs.append((k,*[math.sqrt(sum(e*e for e in es)/6) for es in errors],*[v for ws in w for v in ws]))
  if k==100:break
  for j in range(2):
   g=[sum(errors[j])/6,sum(e*(x-mean)/10 for e,(x,z,y) in zip(errors[j],rows))/6,sum(e*(z-3)/2 for e,(x,z,y) in zip(errors[j],rows))/6 if j else 0]
   w[j]=[a-.1*b for a,b in zip(w[j],g)]
 return logs,[[a+b*(30-mean)/10+c*(z-3)/2 for z in [1,5]] for a,b,c in w]
logs,preds=run(rows); bad,bpred=run([(10,1,300)]+rows[1:])
print(logs[-1],preds,bpred)
assert abs(preds[0][0]-70)<.01 and abs(preds[1][0]-50)<.01 and abs(preds[1][1]-90)<.01
assert abs(logs[-1][1]-20)<.01 and logs[-1][2]<.01
w=1.0
for k in range(20): w-=.05*(3*w-6)*3
assert abs(w-2)<.0001
for n in (0,1,5,20): print(n,(2*n+1)/(2*n+3),1/(2*n+3))
print('PASS: numeric reference only; Excel VBA not executed')
